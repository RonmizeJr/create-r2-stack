import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const baseTemplate = path.join(
  __dirname,
  '../templates/base',
  options.framework
);
