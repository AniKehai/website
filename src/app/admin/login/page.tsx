import { LoginForm } from "@/features/admin/LoginForm";
import { Container } from "@/shared/ui/Section";

export default function AdminLoginPage() {
    return (
        <main className="flex-1">
            <Container className="flex justify-center py-24">
                <LoginForm />
            </Container>
        </main>
    );
}
