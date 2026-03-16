const fs = require('fs');
const fetch = require('node-fetch');

const FIGMA_TOKEN = process.env.FIGMA_TOKEN;
const FILE_KEY = process.env.FIGMA_FILE_KEY;

async function syncFigmaTokens() {
  const response = await fetch(
    `https://api.figma.com/v1/files/${FILE_KEY}`,
    {
      headers: {
        'X-Figma-Token': FIGMA_TOKEN,
      },
    }
  );

  const data = await response.json();
  
  // Extract design tokens (example: colors)
  const colors = extractColors(data.document);
  const typography = extractTypography(data.document);
  const spacing = extractSpacing(data.document);

  // Save to JSON files
  fs.writeFileSync(
    'tokens/colors.json',
    JSON.stringify(colors, null, 2)
  );
  fs.writeFileSync(
    'tokens/typography.json',
    JSON.stringify(typography, null, 2)
  );
  fs.writeFileSync(
    'tokens/spacing.json',
    JSON.stringify(spacing, null, 2)
  );

  console.log('✅ Design tokens synced successfully!');
}

syncFigmaTokens().catch(console.error);