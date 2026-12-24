import { Data } from '@angular/router';

export interface SeoData {
  title: string;
  description: string;
}

export interface SupportInfoItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SupportHelpItem extends SupportInfoItem {
  categoryId: string;
  route: string;
}

export interface SupportCategory {
  id: string;
  label: string;
  icon: string;
}

export interface SupportFaqItem {
  id: string;
  categoryId: string;
  question: string;
  answer: string;
}

export interface ShippingStep {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PolicyItem {
  title: string;
  description: string;
  points?: readonly string[];
}

export interface PolicySection {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: readonly PolicyItem[];
}

interface SupportPageBase {
  title: string;
  description: string;
  eyebrow: string;
  icon: string;
}

export interface InformationSupportPage extends SupportPageBase {
  kind: 'information';
  items: readonly SupportInfoItem[];
}

export interface HelpSupportPage extends SupportPageBase {
  kind: 'help';
  searchPlaceholder: string;
  categories: readonly SupportCategory[];
  items: readonly SupportHelpItem[];
}

export interface FaqSupportPage extends SupportPageBase {
  kind: 'faq';
  categories: readonly SupportCategory[];
  items: readonly SupportFaqItem[];
}

export interface ShippingSupportPage extends SupportPageBase {
  kind: 'shipping';
  steps: readonly ShippingStep[];
  items: readonly SupportInfoItem[];
}

export interface PolicySupportPage extends SupportPageBase {
  kind: 'policy';
  sections: readonly PolicySection[];
}

export type SupportPage =
  | InformationSupportPage
  | HelpSupportPage
  | FaqSupportPage
  | ShippingSupportPage
  | PolicySupportPage;

export interface SupportRouteData {
  supportInfo: SupportPage;
  seo: SeoData;
}

export interface PolicyPageData {
  title: string;
  description: string;
  eyebrow: string;
  icon: string;
  sections: readonly PolicySection[];
}

export interface PolicyRouteData {
  policyInfo: PolicyPageData;
  seo: SeoData;
}

export interface SeoRouteData {
  seo: SeoData;
}

export function supportRouteData(data: SupportRouteData): SupportRouteData {
  return data;
}

export function policyRouteData(data: PolicyRouteData): PolicyRouteData {
  return data;
}

export function seoRouteData(data: SeoRouteData): SeoRouteData {
  return data;
}

export function parseSupportRouteData(data: Data): SupportRouteData | null {
  const supportInfo = data['supportInfo'];
  const seo = data['seo'];

  if (!isSupportPage(supportInfo) || !isSeoData(seo)) {
    return null;
  }

  return { supportInfo, seo };
}

export function parsePolicyRouteData(data: Data): PolicyRouteData | null {
  const policyInfo = data['policyInfo'];
  const seo = data['seo'];

  if (!isPolicyPage(policyInfo) || !isSeoData(seo)) {
    return null;
  }

  return { policyInfo, seo };
}

export function parseSeoRouteData(data: Data): SeoRouteData | null {
  const seo = data['seo'];
  return isSeoData(seo) ? { seo } : null;
}

function isSeoData(value: unknown): value is SeoData {
  return isRecord(value)
    && typeof value['title'] === 'string'
    && typeof value['description'] === 'string';
}

function isSupportPage(value: unknown): value is SupportPage {
  if (!isRecord(value) || typeof value['kind'] !== 'string') {
    return false;
  }

  return ['information', 'help', 'faq', 'shipping', 'policy'].includes(value['kind']);
}

function isPolicyPage(value: unknown): value is PolicyPageData {
  return isRecord(value)
    && typeof value['title'] === 'string'
    && typeof value['description'] === 'string'
    && typeof value['eyebrow'] === 'string'
    && typeof value['icon'] === 'string'
    && Array.isArray(value['sections']);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
