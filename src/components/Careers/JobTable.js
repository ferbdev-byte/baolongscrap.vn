'use client';

import { useEffect, useState } from 'react';
import JobDescription from './JobDescription';

const ALL = 'Tất cả';

/**
 * Openings on /careers as a ruled table, a filter by department above it. Every row is in the server HTML and the
 * first client render ("Tất cả"); the filter only hides rows after a click. Each row opens (details) on its posting,
 * id jd-<id> as on the old page, so /careers#jd-1 still lands on it.
 */
export default function JobTable({ jobs }) {
  const [department, setDepartment] = useState(ALL);
  const departments = [ALL, ...new Set(jobs.map(job => job.department))];

  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target?.tagName === 'DETAILS') target.open = true;
  }, []);

  return (
    <>
      <div className="loc" role="group" aria-label="Lọc theo bộ phận">
        {departments.map(name => (
          <button
            key={name}
            type="button"
            className="nut"
            aria-pressed={name === department}
            onClick={() => setDepartment(name)}
          >
            {name}
            <span>
              {name === ALL ? jobs.length : jobs.filter(job => job.department === name).length}
            </span>
          </button>
        ))}
      </div>
      <div className="viec-cot" aria-hidden="true">
        <span>Vị trí</span>
        <span>Bộ phận</span>
        <span>Nơi làm việc</span>
        <span>Hình thức</span>
      </div>
      <ul className="viec-ds">
        {jobs.map(job => (
          <li key={job.id} hidden={department !== ALL && job.department !== department}>
            <details id={`jd-${job.id}`}>
              <summary>
                <span className="viec-ten">{job.title}</span>
                <span className="viec-o">
                  <span className="sr-only">Bộ phận: </span>
                  {job.department}
                </span>
                <span className="viec-o">
                  <span className="sr-only">Nơi làm việc: </span>
                  {job.location}
                </span>
                <span className="viec-o">
                  <span className="sr-only">Hình thức: </span>
                  {job.type}
                </span>
                <span className="nut viec-xem">Xem và ứng tuyển</span>
              </summary>
              <div className="viec-mo">
                {(job.urgent || job.deadline) && (
                  <p className="viec-han">
                    {job.urgent && <span className="tuyen-gap">Tuyển gấp</span>}
                    {job.deadline && `Hạn nộp: ${job.deadline}`}
                  </p>
                )}
                <JobDescription text={job.description} />
                <a className="nut nut-chanh" href="#application-form" data-vi-tri={job.title}>
                  Ứng tuyển vị trí này
                </a>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
