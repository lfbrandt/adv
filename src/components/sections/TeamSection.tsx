import Link from "next/link";

import { teamMembers } from "@/data/team";

export function TeamSection() {
  return (
    <section
      id="equipe"
      className="team-section"
      aria-labelledby="team-title"
    >
      <div className="container team-section__container">
        <header className="team-section__header">
          <div>
            <p className="team-section__eyebrow">Equipe</p>
            <h2 id="team-title" className="team-section__title">
              Experiência, técnica e visão estratégica.
            </h2>
          </div>

          <p className="team-section__introduction">
            O escritório Vidolin &amp; Goetzke é conduzido por profissionais com
            trajetórias complementares, unindo prática jurídica, gestão e visão
            estratégica.
          </p>
        </header>

        <div className="team-section__grid">
          {teamMembers.map((member) => (
            <article className="team-member" key={member.number}>
              <div className="team-member__identity">
                <h3 className="team-member__name">{member.name}</h3>
                <p className="team-member__role">{member.role}</p>
                <p className="team-member__oab">{member.oab}</p>
              </div>

              <div className="team-member__details">
                <p className="team-member__summary">{member.summary}</p>

                <div className="team-member__areas">
                  <p className="team-member__areas-label">Áreas de atuação</p>
                  <ul>
                    {member.areas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>

                {member.href ? (
                  <Link
                    className="editorial-link team-member__link"
                    href={member.href}
                    aria-label={`Ver perfil de ${member.name}`}
                  >
                    Ver perfil
                    <span className="editorial-link__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
