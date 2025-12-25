# Flow SDK

TypeScript SDK containing shared interfaces and types for Flow projects.

## Installation

Install directly from GitHub:

```bash
npm install git+https://github.com/yourusername/flow-sdk.git
```

Or add to your `package.json`:

```json
{
  "dependencies": {
    "@flow/sdk": "git+https://github.com/yourusername/flow-sdk.git"
  }
}
```

## Usage

```typescript
import { IVersion } from '@flow/sdk';

const version: IVersion = {
  version: '1.0.0',
  description: 'Initial release',
  authors: ['John Doe'],
  date: '2024-01-01'
};
```

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

## Structure

- `src/interfaces/` - Contains all interface definitions
- `dist/` - Compiled JavaScript and TypeScript declaration files