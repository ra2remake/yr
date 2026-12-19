import type { Pack } from '@ra2remake/engine/packages/content/index.js'
export const expansion: Pack = {
  id: 'ww:yr',
  version: '2.0.0',
  requires: {
    'ww:ra2': '2.0.0',
    'ww:yr-mechanics': '1.0.0',
  },
}

export const mapSource = { owner: expansion.id, folder: 'yr', optional: false } as const
