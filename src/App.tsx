import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { SURVEYS as LIST } from './surveys';
import { getSurvey } from './surveys';
import { useRoute } from './shared';
import { Home } from './Home';
import { SurveyForm } from './SurveyForm';
import { Results } from './Results';

function Pages() {
  const [slug, view] = useRoute();
  const survey = slug ? getSurvey(slug) : undefined;
  if (!survey) return <Home />;
  return view === 'results' ? <Results key={`${survey.slug}-r`} survey={survey} /> : <SurveyForm key={survey.slug} survey={survey} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="survey" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.business, kind: m.kind })) : []} />
    </>
  );
}
