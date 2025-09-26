module.exports = {
  // Windows-specific configuration for Contentlayer
  sourceFileExtensions: ['md', 'mdx'],
  contentDirPath: './content',
  contentDirExclude: ['node_modules', '.git', '.next'],
  // Disable ESM warnings on Windows
  disableImportAliasWarning: true,
  // Use CommonJS for better Windows compatibility
  onExtraFieldData: (document, context) => ({
    ...context,
    // Normalize Windows paths
    filePath: context.filePath?.replace(/\\/g, '/'),
  }),
};