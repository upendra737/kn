/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavLink {
  label: string;
  labelNe: string;
  href: string;
}

export type ProduceCategory = 'All' | 'Leafy Greens' | 'Root Crops' | 'Seasonal Specialities';

export interface ProduceItem {
  id: string;
  name: string;
  nameNe: string;
  category: ProduceCategory;
  categoryNe: string;
  imageUrl: string;
  status: 'In Season' | 'Coming Next Month';
  statusNe: string;
  harvestCycle: string;
  harvestCycleNe: string;
  description: string;
  descriptionNe: string;
  nutrients: string[];
  nutrientsNe: string[];
}

export interface PillarDetail {
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
  iconName: string;
}

export interface FarmStandard {
  step: string;
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
}

export interface VendorInquiry {
  fullName: string;
  vendorType: 'Individual' | 'Restaurant' | 'Wholesale Distributor' | 'Supermarket';
  message: string;
}
