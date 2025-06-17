import './styles/theme.css';
import './styles/global.css';

import { Container } from './components/Container';
import { Heading } from './components/Heading';
import { Logo } from './components/Logo';
import { Menu } from './components/Menu';
import { CountDown } from './components/CountDown';
import { DefaultInput } from './components/DefaultInput';
import { Cycles } from './components/Cycles';
import { DefaultButton } from './components/DefaultButton';

import { PlayCircleIcon, StopCircleIcon } from 'lucide-react';

export const App = () => {
  return (
    <>
      <Container>
        <Logo />
      </Container>
      <Container>
        <Menu />
      </Container>
      <Container>
        <CountDown />
      </Container>
      <Container>
        <form action='' className='form'>
          <div className='formRow'>
            <DefaultInput id='meuInput' type='text' labelText='task' placeholder='Type something...' />
          </div>
          <div className='formRow'>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
          <div className='formRow'>
            <Cycles />
          </div>
          <div className='formRow'>
            <DefaultButton color='green'>
              <PlayCircleIcon />
            </DefaultButton>
            <DefaultButton color='red'>
              <StopCircleIcon />
            </DefaultButton>
          </div>
        </form>
      </Container>
      <Container>
        <Heading>Footer</Heading>
      </Container>
    </>
  );
};
