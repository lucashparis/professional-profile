import ProfilePage from "../components/ProfilePage";
import SavedLanguageRedirect from "../components/SavedLanguageRedirect";

export default function Page() {
  return (
    <>
      <SavedLanguageRedirect />
      <ProfilePage lang="pt" />
    </>
  );
}
