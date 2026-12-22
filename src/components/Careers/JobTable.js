'use client';

import { useEffect, useState } from 'react';
import { COMPANY } from '@/src/data/localPages';

const ALL = 'Tất cả';

/**
 * Openings on /careers as ruled rows, a filter by department above them. Every row and posting is in the server HTML;
 * a row's button opens its posting (CSS animates the .mo class), the filter folds the other rows away and makes them
 * inert. Each row keeps the old page's id jd-<id>, so /careers#jd-1 still lands on it and opens it.
 */
export default function JobTable({ jobs }) {
  const [department, setDepartment] = useState(ALL);
  const [open, setOpen] = useState([]);
  const departments = [ALL, ...new Set(jobs.map(job => job.department))];
  const shown = jobs.filter(job => department === ALL || job.department === department);

  useEffect(() => {
    const openFromHash = () => {
      const job = jobs.find(j => window.location.hash === `#jd-${j.id}`);
      if (!job) return;
      setDepartment(ALL);
      setOpen(ids => (ids.includes(job.id) ? ids : [...ids, job.id]));
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [jobs]);

  const toggle = id =>
    setOpen(ids => (ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]));

  return (
    <>
      <div className="vt-thanh">
        <div className="vt-loc" role="group" aria-label="Lọc theo bộ phận">
          {departments.map(name => (
            <button
              key={name}
              type="button"
              className="vt-nut"
              aria-pressed={name === department}
              onClick={() => setDepartment(name)}
            >
              {name}
              <span className="vt-dem">
                {name === ALL ? jobs.length : jobs.filter(job => job.department === name).length}
              </span>
            </button>
          ))}
        </div>
        {/* the department in the sentence: the text changes even when the count does not, so it is read again */}
        <p className="vt-bao" aria-live="polite">
          {`Đang hiện ${shown.length} vị trí${department === ALL ? '' : `, bộ phận ${department}`}`}
        </p>
      </div>
      <ul className="vt-ds">
        {jobs.map(job => {
          const hidden = !shown.includes(job);
          const isOpen = open.includes(job.id);
          return (
            <li
              key={job.id}
              id={`jd-${job.id}`}
              className={`vt-dong${isOpen ? ' mo' : ''}${hidden ? ' vt-an' : ''}`}
              inert={hidden ? '' : undefined}
            >
              <div className="vt-khung">
                <h3 className="vt-h">
                  <button
                    type="button"
                    className="vt-mo"
                    aria-expanded={isOpen}
                    aria-controls={`vt-ct-${job.id}`}
                    onClick={() => toggle(job.id)}
                  >
                    <span className="vt-ten">{job.title}</span>
                    <span className="vt-phu">
                      <span>
                        {job.department} · {job.location} · {job.type}
                      </span>
                      {job.urgent && <span className="vt-gap">Tuyển gấp</span>}
                      {job.deadline && <span className="vt-han">Hạn nộp: {job.deadline}</span>}
                    </span>
                    <span className="vt-dau" aria-hidden="true" />
                  </button>
                </h3>
                <div className="vt-ct" id={`vt-ct-${job.id}`}>
                  <div className="vt-trong">
                    {job.intro && <p className="vt-mo-dau">{job.intro}</p>}
                    <div className="vt-cot3">
                      {job.lists.map(([title, items]) => (
                        <div className="vt-cot" key={title}>
                          <h4 className="vt-nhan">{title}</h4>
                          <ul>
                            {items.map(item => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="vt-cuoi">
                      {job.cvByEmail && (
                        <p className="vt-lh">
                          <span className="vt-lh-nhan">Liên hệ ứng tuyển</span> Gửi CV qua email{' '}
                          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                        </p>
                      )}
                      <a className="nut nut-chanh" href="#application-form" data-vi-tri={job.title}>
                        Ứng tuyển vị trí này
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
