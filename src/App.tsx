import { getSurvey } from './surveys';
import { useRoute } from './shared';
import { Home } from './Home';
import { SurveyForm } from './SurveyForm';
import { Results } from './Results';

export default function App() {
  const [slug, view] = useRoute();
  const survey = slug ? getSurvey(slug) : undefined;
  if (!survey) return <Home />;
  return view === 'results' ? <Results key={`${survey.slug}-r`} survey={survey} /> : <SurveyForm key={survey.slug} survey={survey} />;
}
