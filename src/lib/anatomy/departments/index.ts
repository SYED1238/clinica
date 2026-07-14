/**
 * Department registry — maps service slugs to their visualization factories.
 */

import type { DepartmentFactory } from '../renderer';
import { createCardiology } from './cardiology';
import { createNeurology } from './neurology';
import { createOrthopedics } from './orthopedics';
import { createENT } from './ent';
import { createEyeCare } from './eyeCare';
import { createDental } from './dental';
import { createDermatology } from './dermatology';
import { createPediatrics } from './pediatrics';
import { createGynecology } from './gynecology';
import { createGeneralMedicine } from './generalMedicine';
import { createFallback } from './fallback';

const registry: Record<string, DepartmentFactory> = {
  cardiology: createCardiology,
  neurology: createNeurology,
  orthopedics: createOrthopedics,
  ent: createENT,
  'eye-care': createEyeCare,
  'dental-care': createDental,
  dermatology: createDermatology,
  pediatrics: createPediatrics,
  gynecology: createGynecology,
  'general-medicine': createGeneralMedicine,
};

/** Get the visualization factory for a department slug. Falls back to DNA helix. */
export function getDepartmentFactory(slug: string): DepartmentFactory {
  return registry[slug] ?? createFallback;
}
