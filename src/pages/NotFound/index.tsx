import { Container } from '../../components/Container';
import { GenericHtml } from '../../components/GenericHtml';
import { Heading } from '../../components/Heading';
import { RouterLink } from '../../components/RouterLink';
import { MainTemplate } from '../../templates/MainTemplate';

export function NotFound() {
  return (
    <MainTemplate>
      <Container>
        <GenericHtml>
          <Heading>404 - Page Not Found 🚀</Heading>
          <p>
            Oops! It looks like the page you're trying to access doesn't exist. Maybe it went on vacation, decided to
            explore the universe, or got lost somewhere between two black holes. 🌌
          </p>
          <p>
            But don't worry, you're not lost in space (yet). You can safely head back to the{' '}
            <RouterLink href='/'>main page</RouterLink> or{' '}
            <RouterLink href='/history'>your browsing history</RouterLink> — or just hang out here and pretend you've
            discovered a secret page only the coolest explorers can access. 🧭✨
          </p>
          <p>
            If you think this page should exist (or if you want to chat about time travel and wormholes), feel free to
            get in touch. Otherwise, use the menu to return to the real world.
          </p>
          <p>
            In the meantime, here's something to ponder: “If a page doesn't exist on the internet, did it ever really
            exist?” 🤔💭
          </p>
        </GenericHtml>
      </Container>
    </MainTemplate>
  );
}
