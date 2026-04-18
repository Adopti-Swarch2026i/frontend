import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DependencyProvider } from "@/context/DependencyContext";
import { AuthProvider } from "@/context/AuthContext";
import { ChatProvider } from "@/context/ChatContext";
import { AppLayout } from "@/adapters/in/components/layout/AppLayout";
import { LoginPage } from "@/adapters/in/pages/LoginPage";
import { DashboardPage } from "@/adapters/in/pages/DashboardPage";
import LandingPage from "@/pages/LandingPage";
import { PetDetailPage } from "@/adapters/in/pages/PetDetailPage";
import { CreateReportPage } from "@/adapters/in/pages/CreateReportPage";
import { EditReportPage } from "@/adapters/in/pages/EditReportPage";
import { ChatPage } from "@/adapters/in/pages/ChatPage";
import { ProfilePage } from "@/adapters/in/pages/ProfilePage";
import { NotFoundPage } from "@/adapters/in/pages/NotFoundPage";
import { ErrorBoundary } from "@/adapters/in/components/shared/ErrorBoundary";
import { ROUTES } from "@/config/routes";

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <DependencyProvider>
          <AuthProvider>
            <ChatProvider>
            <Routes>
              <Route path={ROUTES.LANDING} element={<LandingPage />} />
              <Route path={ROUTES.LOGIN} element={<LoginPage />} />
              <Route element={<AppLayout />}>
                <Route
                  path={ROUTES.DASHBOARD}
                  element={<DashboardPage />}
                />
                <Route
                  path={ROUTES.PET_DETAIL}
                  element={<PetDetailPage />}
                />
                <Route
                  path={ROUTES.CREATE_REPORT}
                  element={<CreateReportPage />}
                />
                <Route
                  path={ROUTES.EDIT_REPORT}
                  element={<EditReportPage />}
                />
                <Route path={ROUTES.CHAT} element={<ChatPage />} />
                <Route
                  path={ROUTES.CHAT_CONVERSATION}
                  element={<ChatPage />}
                />
                <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            </ChatProvider>
          </AuthProvider>
        </DependencyProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
