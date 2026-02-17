/**
 * Company Intel: heuristic only. No external APIs or scraping.
 * Industry inferred from JD keywords; size from known list or default Startup.
 */

const KNOWN_ENTERPRISE = [
  'amazon', 'microsoft', 'google', 'meta', 'apple', 'infosys', 'tcs', 'wipro',
  'accenture', 'capgemini', 'cognizant', 'ibm', 'oracle', 'sap', 'adobe',
  'netflix', 'uber', 'paypal', 'salesforce', 'vmware', 'cisco', 'intel',
  'nvidia', 'qualcomm', 'goldman sachs', 'morgan stanley', 'jpmorgan',
  'hcl', 'tech mahindra', 'ltimindtree', 'mindtree', 'deloitte', 'ey', 'kpmg',
]

const INDUSTRY_KEYWORDS = [
  { keywords: ['fintech', 'banking', 'finance', 'payment', 'trading'], industry: 'Financial Technology' },
  { keywords: ['healthcare', 'health', 'medical', 'pharma'], industry: 'Healthcare Technology' },
  { keywords: ['ecommerce', 'e-commerce', 'retail'], industry: 'E‑commerce & Retail' },
  { keywords: ['edtech', 'education', 'learning'], industry: 'EdTech' },
  { keywords: ['saas', 'enterprise software', 'b2b'], industry: 'Enterprise Software' },
]

const DEFAULT_INDUSTRY = 'Technology Services'

export function computeCompanyIntel(company, jdText = '') {
  const name = (company && String(company).trim()) || ''
  if (!name) {
    return null
  }

  const nameLower = name.toLowerCase()
  const jdLower = (jdText && String(jdText)) || ''

  const isEnterprise = KNOWN_ENTERPRISE.some((c) => nameLower.includes(c))
  const sizeCategory = isEnterprise ? 'enterprise' : 'startup'
  const sizeLabel =
    sizeCategory === 'enterprise'
      ? 'Enterprise (2000+)'
      : sizeCategory === 'mid-size'
        ? 'Mid-size (200–2000)'
        : 'Startup (<200)'

  let industry = DEFAULT_INDUSTRY
  for (const { keywords, industry: ind } of INDUSTRY_KEYWORDS) {
    if (keywords.some((kw) => jdLower.includes(kw))) {
      industry = ind
      break
    }
  }

  const typicalHiringFocus =
    sizeCategory === 'enterprise'
      ? 'Structured DSA and core CS fundamentals; emphasis on problem-solving and system design.'
      : sizeCategory === 'mid-size'
        ? 'Balance of fundamentals and hands-on stack; system design and culture fit.'
        : 'Practical problem-solving and stack depth; fast iteration and ownership.'

  return {
    companyName: name,
    industry,
    sizeCategory,
    sizeLabel,
    typicalHiringFocus,
  }
}
