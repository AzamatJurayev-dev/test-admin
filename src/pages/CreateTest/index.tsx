import { AppText } from "../../components/ui/AppText";
import TestForm from "./components/TestForm";
const CreateTestPage = () => {
  return (
    <div className="w-full bg-white dark:bg-gray-800 shadow-xs rounded-xl border border-gray-200 dark:border-gray-800 p-6">
      <AppText variant="header1" className="mb-4">
        Create New Test
      </AppText>
      <TestForm />
    </div>
  );
};

export default CreateTestPage;
