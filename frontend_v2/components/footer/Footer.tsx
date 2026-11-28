import Link from "next/link";
const GROUPS = {
  Services:[["RCM Services","/services"],["Medical Billing","/medical-billing-services"],["Denial Management","/denial-management"],["Claim Scrubbing","/claim-scrubbing"]],
  Solutions:[["For Practices","/rcm-for-independent-practices"],["For Specialty Groups","/solutions"],["RCM Automation","/solutions/rcm-automation"],["Intelligent Claims","/solutions/intelligent-claims"]],
  Company:[["About MEDVOXA","/company"],["Providers","/providers"],["Pricing","/pricing"],["Careers","/careers"],["Contact","/contact"]],
  Resources:[["Security","/security"],["Specialties","/specialties"],["HIPAA & Billing","/hipaa-and-medical-billing"],["Founding Program","/founding"],["Privacy","/privacy"],["Terms","/terms"]],
};
export default function Footer(){return <footer className="site-footer"><div className="m-container footer-main"><div className="footer-brand"><img src="/logo-dark.svg" alt="MEDVOXA"/><p>Structured revenue cycle management for independent practices and specialty groups.</p><div className="footer-status"><span/>Now onboarding practices</div><a href="mailto:hello@medvoxa.com">hello@medvoxa.com</a></div><div className="footer-groups">{Object.entries(GROUPS).map(([name,links])=><div key={name}><h4>{name}</h4>{links.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</div>)}</div></div><div className="m-container footer-bottom"><span>© {new Date().getFullYear()} MEDVOXA. All rights reserved.</span><span>CPT® is a registered trademark of the American Medical Association.</span></div></footer>}
