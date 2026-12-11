import { LoginForm } from "@/components/admin/LoginForm";
import { Container } from "@/components/ui/Section";

export default function AdminLoginPage() {
    return (
        <main className="flex-1">
            <Container className="flex justify-center py-24">
                <LoginForm />
            </Container>
        </main>
    );
}
