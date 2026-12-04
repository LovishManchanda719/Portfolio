import { ArrowUpRight } from 'lucide-react';
import type { IconType } from 'react-icons';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiBootstrap, SiC, SiCodeforces, SiCplusplus, SiExpress, SiGit, SiGithub,
  SiHtml5, SiIeee, SiJavascript, SiLeetcode, SiMongodb, SiMysql, SiNextdotjs,
  SiNodedotjs, SiPython, SiReact, SiRender, SiTailwindcss, SiVercel,
} from 'react-icons/si';
import { ACHIEVEMENTS, EDUCATION, EXTRACURRICULAR, SKILLS } from '../constants';
import dtuLogo from '../assets/dtu-logo.png';
import snehLogo from '../assets/sneh-international-logo.png';
import gdgLogo from '../assets/gdg-dtu-logo.png';

const educationLogos: Partial<Record<string, string>> = {
  'Delhi Technological University (DTU)': dtuLogo,
  'Sneh International School': snehLogo,
};

const activityLogos: Partial<Record<string, string>> = {
  'Google Developer Group DTU': gdgLogo,
  'GDG DTU': gdgLogo,
};

const platformIcons: Partial<Record<string, { Icon: IconType; color: string }>> = {
  LeetCode: { Icon: SiLeetcode, color: '#a95f00' },
  Codeforces: { Icon: SiCodeforces, color: '#1764a3' },
};

const skillIcons: Partial<Record<string, { Icon: IconType; color?: string }>> = {
  'C++': { Icon: SiCplusplus, color: '#00599c' },
  C: { Icon: SiC, color: '#3949a0' },
  Python: { Icon: SiPython, color: '#3776ab' },
  JavaScript: { Icon: SiJavascript, color: '#806600' },
  'React.js': { Icon: SiReact, color: '#087e9d' },
  'Next.js': { Icon: SiNextdotjs },
  'Node.js': { Icon: SiNodedotjs, color: '#397439' },
  'Express.js': { Icon: SiExpress },
  HTML5: { Icon: SiHtml5, color: '#bd491e' },
  CSS3: { Icon: FaCss3Alt, color: '#1570b5' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#057e91' },
  Bootstrap: { Icon: SiBootstrap, color: '#7241ba' },
  MongoDB: { Icon: SiMongodb, color: '#12764d' },
  MySQL: { Icon: SiMysql, color: '#447189' },
  Git: { Icon: SiGit, color: '#bb412e' },
  GitHub: { Icon: SiGithub },
  Vercel: { Icon: SiVercel },
  Render: { Icon: SiRender, color: '#51448f' },
};

export function AboutDetails() {
  return (
    <div className="about-details">
      <div className="detail-block">
        <h3>Education</h3>
        {EDUCATION.slice(0, 2).map((entry) => {
          const logo = educationLogos[entry.institution];
          return (
            <div className="about-logo-row" key={entry.degree}>
              {logo && (
                <div className="about-logo">
                  <img src={logo} alt="" className={logo === dtuLogo ? 'dtu-seal' : undefined} />
                </div>
              )}
              <div className="education-entry">
                <strong>{entry.institution}</strong>
                <span>{entry.degree}</span>
                <small>{entry.duration} <b>{entry.grade}</b></small>
              </div>
            </div>
          );
        })}
      </div>

      <div className="detail-block">
        <h3>Tools I use</h3>
        {SKILLS.map((group) => (
          <div className="skill-group" key={group.category}>
            <span>{group.category}</span>
            {group.category === 'CS Fundamentals' ? (
              <p>{group.items.join(' · ')}</p>
            ) : (
              <ul className="skill-icons" role="list">
                {group.items.map((skill) => {
                  const brand = skillIcons[skill];
                  return (
                    <li key={skill}>
                      {brand && <brand.Icon color={brand.color} aria-hidden="true" />}
                      {skill}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="detail-block">
        <h3>Beyond the code</h3>
        <div className="activity-list">
          {EXTRACURRICULAR.map((activity) => {
            const logo = activityLogos[activity.organization];
            return (
              <div className="about-logo-row" key={activity.role}>
                {activity.organization === 'IEEE DTU' && (
                  <div className="about-logo"><SiIeee color="#00629b" aria-hidden="true" /></div>
                )}
                {logo && <div className="about-logo"><img src={logo} alt="" /></div>}
                <p><strong>{activity.role}</strong><span>{activity.organization}</span></p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="detail-block coding-block">
        <h3>Problem solving</h3>
        {ACHIEVEMENTS.map((achievement) => {
          const brand = platformIcons[achievement.platform];
          return (
            <a className="coding-link about-logo-row" href={achievement.link} key={achievement.platform} target="_blank" rel="noreferrer">
              {brand && <div className="about-logo"><brand.Icon style={{ color: brand.color }} aria-hidden="true" /></div>}
              <span><strong>{achievement.platform}</strong><small>{achievement.description}</small></span>
              <ArrowUpRight className="coding-arrow" size={16} aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
