import * as React from 'react';
import { INexusHomeProps } from './INexusHomeProps';
import styles from '../styles/NexusHome.module.scss';

// ── Types ──────────────────────────────────────────────────────────────────

type BadgeStatus = 'onTime' | 'dueSoon' | 'late';
type FileType = 'pdf' | 'xlsx' | 'folder' | 'doc';

interface IAssignment {
  id: number;
  title: string;
  code: string;
  status: BadgeStatus;
}

interface IFileItem {
  id: number;
  name: string;
  path: string;
  type: FileType;
  starred?: boolean;
  expiry?: string;
  urgent?: boolean;
}

interface IEnterpriseRow {
  id: number;
  name: string;
  size: string;
  modified: string;
  itemId: string;
  createdBy: string;
  createdOn: string;
  selected: boolean;
}

// ── Mock Data ───────────────────────────────────────────────────────────────

const ASSIGNMENTS: IAssignment[] = [
  { id: 1, title: 'Corrections TA Workflow', code: '20FA11234-03/11/2026', status: 'onTime' },
  { id: 2, title: 'Corrections TA Workflow', code: '20FA11234-03/11/2026', status: 'onTime' },
  { id: 3, title: 'Corrections TA Workflow', code: '20FA11234-03/11/2026', status: 'dueSoon' },
  { id: 4, title: 'Review TA Workflow',      code: '20FA11234-03/11/2026', status: 'late' },
  { id: 5, title: 'Review TA Workflow',      code: '20FA11234-03/11/2026', status: 'dueSoon' },
  { id: 6, title: 'Review TA Workflow',      code: '20FA11234-03/11/2026', status: 'late' },
];

const RECENT_FILES: IFileItem[] = [
  { id: 1, name: 'Strategic_Plan_2025.pdf',  path: 'Enterprise /…/ 01 – Mission Output', type: 'pdf' },
  { id: 2, name: 'Mission Output',            path: 'Enterprise /…',                      type: 'folder' },
  { id: 3, name: 'test1.xl',                  path: 'Enterprise /…/ Mission Output',      type: 'xlsx' },
  { id: 4, name: 'document.xl',               path: 'Enterprise /…/ Mission Output',      type: 'xlsx' },
];

const FAVOURITES: IFileItem[] = [
  { id: 1, name: 'document.xl',      path: 'Enterprise /…/ 01 – Mission Output', type: 'xlsx',  starred: true },
  { id: 2, name: 'document.xl',      path: 'Enterprise /…/ 01 – Mission Output', type: 'xlsx',  starred: true },
  { id: 3, name: 'AFR - 14MMQ2289', path: 'Enterprise /…/ AFR – 14MMQ2289',     type: 'folder', starred: true },
  { id: 4, name: 'document.xl',      path: 'Enterprise /…/ 01 – Mission Output', type: 'pdf',   starred: true },
];

const RESERVED: IFileItem[] = [
  { id: 1, name: 'filename.pdf',            path: '', type: 'pdf',  expiry: 'Expiring today',     urgent: true },
  { id: 2, name: 'document.xl',             path: '', type: 'xlsx', expiry: 'Expiring today',     urgent: true },
  { id: 3, name: 'filename 1.pdf',          path: '', type: 'pdf',  expiry: 'Expiring tomorrow',  urgent: false },
  { id: 4, name: 'Strategic_Plan_2025.pdf', path: '', type: 'pdf',  expiry: 'Expiring tomorrow',  urgent: false },
];

const ENTERPRISE_ROWS: IEnterpriseRow[] = [
  { id: 1, name: 'Board Documents',                        size: '35,263 items', modified: '09/25/2024 11:36 AM', itemId: '564163', createdBy: 'Systems Admin',  createdOn: '09/25/2024', selected: false },
  { id: 2, name: 'Final Capacity Development Documents',   size: '11,967 items', modified: '09/26/2024 12:11 PM', itemId: '582574', createdBy: 'Lenin, John',    createdOn: '01/21/2020', selected: false },
  { id: 3, name: 'Final Publications (Nexus.org)',         size: '11,967 items', modified: '09/26/2024 12:11 PM', itemId: '617498', createdBy: 'Pragya, Smita',  createdOn: '01/21/2020', selected: false },
  { id: 4, name: 'Country Operations 1',                   size: '11,967 items', modified: '09/26/2024 12:11 PM', itemId: '163754', createdBy: 'Kumar, Nirmal',  createdOn: '03/12/2014', selected: false },
  { id: 5, name: 'Country Operations',                     size: '11,967 items', modified: '09/26/2024 12:11 PM', itemId: '582023', createdBy: 'Johnson, Brad',  createdOn: '12/08/2018', selected: false },
];

// ── Sub-components ──────────────────────────────────────────────────────────

const BadgeLabel: React.FC<{ status: BadgeStatus }> = ({ status }) => {
  const map = { onTime: 'On Time', dueSoon: 'Due Soon', late: 'Late' };
  return (
    <span className={`${styles.badge} ${styles['badge_' + status]}`}>
      {map[status]}
    </span>
  );
};

const FileIcon: React.FC<{ type: FileType }> = ({ type }) => {
  const icons: Record<FileType, string> = {
    pdf: '📄', xlsx: '📊', folder: '📁', doc: '📝'
  };
  const cls: Record<FileType, string> = {
    pdf: styles.iconPdf, xlsx: styles.iconXlsx, folder: styles.iconFolder, doc: styles.iconDoc
  };
  return <div className={`${styles.fileIcon} ${cls[type]}`}>{icons[type]}</div>;
};

const FileRow: React.FC<{ item: IFileItem; showStar?: boolean }> = ({ item, showStar }) => (
  <div className={styles.fileRow}>
    <FileIcon type={item.type} />
    <div className={styles.fileInfo}>
      <div className={styles.fileName}>{item.name}</div>
      {item.path && <div className={styles.filePath}>{item.path}</div>}
      {item.expiry && <div className={styles.fileExpiry}>{item.expiry}</div>}
    </div>
    {item.urgent && <div className={styles.dotRed} aria-label="Expiring today" />}
    <div className={styles.fileActions}>
      {showStar && <span className={styles.starIcon} title="Favourite">★</span>}
      <span title="Copy link">🔗</span>
      <span title="Info">ℹ</span>
      <span title="More">⋯</span>
    </div>
  </div>
);

const TabPanel: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [activeTab, setActiveTab] = React.useState<'All' | 'Folders' | 'Files'>('All');
  const tabs: ('All' | 'Folders' | 'Files')[] = ['All', 'Folders', 'Files'];

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <span className={styles.panelLabel}>{title}</span>
      </div>
      <div className={styles.tabRow} role="tablist">
        {tabs.map(t => (
          <button
            key={t}
            role="tab"
            aria-selected={activeTab === t}
            className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div>{children}</div>
    </div>
  );
};

// ── Main Component ──────────────────────────────────────────────────────────

const NexusHome: React.FC<INexusHomeProps> = ({ userName, userTitle }) => {
  const [rows, setRows] = React.useState<IEnterpriseRow[]>(ENTERPRISE_ROWS);
  const initials = userName
    ? userName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : 'LH';

  const toggleRow = (id: number): void => {
    setRows(prev => prev.map(r => r.id === id ? { ...r, selected: !r.selected } : r));
  };

  const toggleAll = (): void => {
    const allSelected = rows.every(r => r.selected);
    setRows(prev => prev.map(r => ({ ...r, selected: !allSelected })));
  };

  return (
    <div className={styles.nexusRoot}>

      {/* ── Top Navigation ── */}
      <header className={styles.topbar} role="banner">
        <div className={styles.topbarLogo}>
          <span className={styles.gridIcon}>⊞</span>
          <span>Nexus</span>
        </div>
        <nav className={styles.topbarNav} aria-label="Main navigation">
          {['Home', 'My Workspace', 'TA Workflow', 'Community', 'Nexus AI'].map((item, i) => (
            <a key={item} href="#" className={`${styles.navLink} ${i === 0 ? styles.navLinkActive : ''}`}>{item}</a>
          ))}
        </nav>
        <div className={styles.topbarRight}>
          <div className={styles.searchBox} role="search">
            <span className={styles.searchIcon}>🔍</span>
            <input type="text" placeholder="Search" aria-label="Search Nexus" className={styles.searchInput} />
          </div>
          <a href="#" className={styles.advSearch}>⚙ Advanced Search</a>
          <div className={styles.topbarIcons}>
            <button className={styles.iconBtn} aria-label="Help">?</button>
            <button className={styles.iconBtn} aria-label="Notifications">🔔</button>
            <button className={styles.iconBtn} aria-label="Settings">⚙</button>
          </div>
          <div className={styles.avatar} aria-label={`User: ${userName}`}>{initials}</div>
        </div>
      </header>

      {/* ── Hero Banner ── */}
      <section className={styles.hero} aria-label="Welcome banner">
        <div className={styles.heroBubbles} aria-hidden="true">
          <div className={`${styles.bubble} ${styles.bubble1}`} />
          <div className={`${styles.bubble} ${styles.bubble2}`} />
          <div className={`${styles.bubble} ${styles.bubble3}`} />
          <div className={`${styles.bubble} ${styles.bubble4}`} />
          <div className={`${styles.bubble} ${styles.bubble5}`} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>NEXUS</div>
          <h1 className={styles.heroTitle}>Welcome back.</h1>
          <div className={styles.heroUser}>
            <div className={styles.heroAvatar} aria-hidden="true">{initials}</div>
            <div>
              <div className={styles.heroName}>{userName}</div>
              <div className={styles.heroRole}>{userTitle}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Page Content ── */}
      <main className={styles.pageContent}>

        {/* ── My Assignments ── */}
        <section aria-labelledby="assignments-heading">
          <div className={styles.sectionHeader}>
            <span id="assignments-heading" className={styles.sectionLabel}>My Assignments</span>
            <a href="#" className={styles.viewAll}>View All</a>
          </div>
          <div className={styles.assignmentsRow} role="list">
            {ASSIGNMENTS.map(a => (
              <div key={a.id} className={styles.assignCard} role="listitem">
                <div className={styles.assignTitle}>{a.title}</div>
                <div className={styles.assignCode}>{a.code}</div>
                <div className={styles.assignFooter}>
                  <BadgeLabel status={a.status} />
                  <button className={styles.openBtn} aria-label={`Open ${a.title}`}>↗</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Three Panels ── */}
        <div className={styles.threeCol}>
          <TabPanel title="Recently Accessed">
            {RECENT_FILES.map(f => <FileRow key={f.id} item={f} />)}
          </TabPanel>

          <TabPanel title="Favourites">
            {FAVOURITES.map(f => <FileRow key={f.id} item={f} showStar />)}
          </TabPanel>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelLabel}>Reserved Documents</span>
            </div>
            <p className={styles.reservedInfo}>
              Documents under legal hold or executive-only preservation are immutable during the retention period.
            </p>
            {RESERVED.map(f => <FileRow key={f.id} item={f} />)}
          </div>
        </div>

        {/* ── Enterprise Table ── */}
        <section className={styles.enterpriseSection} aria-labelledby="enterprise-heading">
          <div className={styles.enterpriseHeader}>
            <span id="enterprise-heading" className={styles.sectionLabel}>Enterprise</span>
            <div className={styles.entActions}>
              <button className={styles.iconBtn} aria-label="Open Enterprise">↗</button>
              <button className={styles.iconBtn} aria-label="Favourite">☆</button>
              <button className={styles.iconBtn} aria-label="Grid view">⊞</button>
              <button className={styles.iconBtn} aria-label="Filter">▼</button>
            </div>
          </div>
          <div className={styles.tableWrapper} role="region" aria-label="Enterprise folders">
            <table className={styles.entTable}>
              <thead>
                <tr>
                  <th scope="col">
                    <input
                      type="checkbox"
                      aria-label="Select all rows"
                      checked={rows.every(r => r.selected)}
                      onChange={toggleAll}
                    />
                  </th>
                  <th scope="col">Name ↕</th>
                  <th scope="col">Size ↕</th>
                  <th scope="col">Modified ↕</th>
                  <th scope="col">ID ↕</th>
                  <th scope="col">Created By ↕</th>
                  <th scope="col">Created On ↕</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row.id} className={row.selected ? styles.rowSelected : ''}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={`Select ${row.name}`}
                        checked={row.selected}
                        onChange={() => toggleRow(row.id)}
                      />
                    </td>
                    <td>
                      <div className={styles.rowName}>
                        <span className={styles.folderIcon}>📁</span>
                        <a href="#" className={styles.rowLink}>{row.name}</a>
                      </div>
                    </td>
                    <td>{row.size}</td>
                    <td>{row.modified}</td>
                    <td><a href="#" className={styles.idLink}>{row.itemId}</a></td>
                    <td>{row.createdBy}</td>
                    <td>{row.createdOn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.entFooter}>Showing {rows.length} items</div>
        </section>

      </main>

      {/* ── Footer ── */}
      <footer className={styles.footer} role="contentinfo">
        <span className={styles.footerText}>
          2026 International Monetary Fund. All Rights Reserved. &nbsp;|&nbsp;
          <a href="#" className={styles.footerLink}>Helpline</a>
        </span>
        <div className={styles.footerSocials} aria-label="Social media links">
          {['in', 'ig', 'fb', 'yt', 'x'].map(s => (
            <a key={s} href="#" className={styles.socialLink} aria-label={s}>{s}</a>
          ))}
        </div>
      </footer>

    </div>
  );
};

export default NexusHome;
