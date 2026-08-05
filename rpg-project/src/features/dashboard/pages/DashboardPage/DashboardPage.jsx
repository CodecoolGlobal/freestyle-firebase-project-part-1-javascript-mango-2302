import { useEffect, useState } from "react";
import { get, ref } from "firebase/database";

import PageTitle from "../../../../components/PageTitle";
import { database } from "../../../../firebase/database.js";

function DashboardPage() {
  const [connectionMessage, setConnectionMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function testFirebaseConnection() {
      try {
        const connectionReference = ref(database, "connectionTest/message");

        const snapshot = await get(connectionReference);

        if (!snapshot.exists()) {
          setErrorMessage("The test data does not exist.");
          return;
        }

        setConnectionMessage(snapshot.val());
      } catch (error) {
        console.error(error);
        setErrorMessage("Firebase connection failed.");
      } finally {
        setIsLoading(false);
      }
    }

    testFirebaseConnection();
  }, []);

  return (
    <section>
      <PageTitle
        title="Dashboard"
        description="Overview of your dungeon management system."
      />

      {isLoading && <p>Connecting to Firebase...</p>}

      {errorMessage && <p>{errorMessage}</p>}

      {connectionMessage && <p>{connectionMessage}</p>}
    </section>
  );
}

export default DashboardPage;
