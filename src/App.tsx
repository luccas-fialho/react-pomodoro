import './styles/theme.css';
import './styles/global.css';

import { Heading } from './components/Heading';

export const App = () => {
  return (
    <>
      <Heading>
        <p>Reusing Component</p>
      </Heading>
      <Heading attr='attr' />
      <Heading attr={'attr 1'} />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti ea ducimus neque maiores modi sit vitae hic
        minima molestiae fugiat tempore error, reprehenderit optio numquam placeat ipsum deserunt dolores accusamus.
      </p>
    </>
  );
};
