import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = defineConfig([
  ...nextVitals,
  // next/image no entra en el temario: las fotos van con <img>
  { rules: { '@next/next/no-img-element': 'off' } },
  globalIgnores([
    // carpetas generadas que no hay que revisar
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig
