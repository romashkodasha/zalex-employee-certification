import { Alert, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";

import { useCertificates } from "../../features/requests-list/hooks/useCertificates";
import { RequestsTable } from "../../features/requests-list/components/RequestsTable";

import styles from "./RequestsListPage.module.css";

export function RequestsListPage() {
  const { data, isPending, isError, refetch } = useCertificates();

  return (
    <>
      <div className={styles.header}>
        <div>
          <Typography variant="h4" component="h1">
            Requests List
          </Typography>

          <Typography color="text.secondary">
            View and track your certificate requests.
          </Typography>
        </div>

        <Button
          component={Link}
          to="/request-certificate"
          variant="contained"
          startIcon={<AddIcon />}
        >
          New request
        </Button>
      </div>

      {isError ? (
        <Alert
          severity="error"
          className={styles.error}
          action={
            <Button color="inherit" size="small" onClick={() => void refetch()}>
              Retry
            </Button>
          }
        >
          Unable to load certificate requests.
        </Alert>
      ) : (
        <RequestsTable
          requests={data ?? []}
          isLoading={isPending}
        />
      )}
    </>
  );
}
