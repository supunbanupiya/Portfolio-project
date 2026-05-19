import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <section className="page-section container center-message">
      <h1>404</h1>
      <p>The page you are looking for does not exist.</p>
      <Button to="/">Back to home</Button>
    </section>
  );
}
