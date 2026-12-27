import { notFound } from 'next/navigation';

// Public self-registration is not implemented; fail closed.
export default function SignUpPage() {
    notFound();
}
