import { caseStudies } from '../../content/caseStudies'
import { hackathonProjects } from '../../content/onepage'
import { IconTrophy } from '../icons'
import { CoverArt, Logo, PageTitle, useCaseLink } from '../parts'

// One card per hackathon: what we built there, with the event, its date and the result.
export function HackathonsPage() {
  const caseLink = useCaseLink()
  return <>
    <PageTitle>Hackathons</PageTitle>
    <ul className="op-grid">
      {hackathonProjects.map(({ hackathon: h, card: p }) => <li key={h.id}>
        <a className="op-card" {...caseLink(p.id)}>
          <CoverArt cover={p.cover} name={p.name} />
          {h.award && <span className="op-badge"><IconTrophy size={12} />{h.award}</span>}
          <span className="op-card-body">
            <span className="op-card-event">
              <Logo src={h.icon} mark={h.mark} small />
              <span className="op-card-event-name">{h.name}</span>
              <span className="op-date">{h.date}</span>
            </span>
            <span className="op-card-title">{p.name}</span>
            <span className="op-card-text">{caseStudies[p.id].overview}</span>
          </span>
        </a>
      </li>)}
    </ul>
  </>
}
