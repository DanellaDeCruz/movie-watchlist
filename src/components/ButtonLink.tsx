import { Link } from 'react-router'
import type { LinkProps } from 'react-router'
import './Button.css'

interface ButtonLinkProps extends LinkProps {
  variant?: 'primary' | 'secondary'
}

// Looks like a Button but is a real link, because it goes to another page
function ButtonLink({ variant = 'primary', ...rest }: ButtonLinkProps) {
  return <Link {...rest} className={`button button-${variant}`} />
}

export default ButtonLink
