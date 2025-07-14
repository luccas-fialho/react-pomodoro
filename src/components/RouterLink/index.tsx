import { Link } from 'react-router';

interface RouterLinkProps extends React.ComponentProps<'a'> {
  href: string;
  children: React.ReactNode;
}

export const RouterLink = ({ href, children, ...props }: RouterLinkProps) => {
  return (
    <Link to={href} {...props}>
      {children}
    </Link>
  );
};
