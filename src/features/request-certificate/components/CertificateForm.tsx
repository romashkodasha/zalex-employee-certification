import { Controller, useForm, type SubmitErrorHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, Paper, TextField, Typography } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { RichTextEditor } from "../../../components/RichTextEditor/RichTextEditor";
import dayjs from "dayjs";

import {
  certificateSchema,
  certificateFormDefaults,
  type CertificateFormValues,
} from "../validation";

import { useCreateCertificate } from "../hooks/useCreateCertificate";

import styles from "./CertificateForm.module.css";

export function CertificateForm() {
  const {
    register,
    control,
    handleSubmit,
    setFocus,
    reset,
    formState: { errors },
  } = useForm<CertificateFormValues>({
    resolver: zodResolver(certificateSchema),
    defaultValues: certificateFormDefaults,
    mode: "onChange",
    shouldFocusError: false,
  });

  const mutation = useCreateCertificate();

  const onSubmit = (values: CertificateFormValues) => {
    mutation.mutate(
      {
        ...values,
        issued_on: dayjs(values.issued_on).format("M/D/YYYY"),
      },
      {
        onSuccess: () => reset(),
      },
    );
  };

  const onInvalid: SubmitErrorHandler<CertificateFormValues> = (fieldErrors) => {
    // Focus the first invalid field in visual order.
    const fields = ["address_to", "purpose", "issued_on", "employee_id"] as const;
    const firstInvalid = fields.find((name) => fieldErrors[name]);
    if (firstInvalid) setFocus(firstInvalid);
  };

  const handleReset = () => {
    reset();
    mutation.reset();
  };

  return (
    <Paper className={styles.card} variant="outlined">
      <Typography variant="h5" component="h2">
        Certificate details
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Please complete all required fields.
      </Typography>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
      >
        <fieldset className={styles.fields} disabled={mutation.isPending}>
          <TextField
            {...register("address_to")}
            label="Address to"
            placeholder="e.g. Embassy of Cyprus"
            multiline
            minRows={2}
            required
            error={!!errors.address_to}
            helperText={errors.address_to?.message}
          />

          <Controller
            name="purpose"
            control={control}
            render={({ field, fieldState }) => (
              <RichTextEditor
                ref={field.ref}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                disabled={mutation.isPending}
              />
            )}
          />

          <div className={styles.row}>
            <Controller
              name="issued_on"
              control={control}
              render={({ field, fieldState }) => (
                <DatePicker
                  label="Issued on"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) => {
                    field.onChange(date ? date.format("YYYY-MM-DD") : "");
                  }}
                  minDate={dayjs().add(1, "day")}
                  format="MM/DD/YYYY"
                  disabled={mutation.isPending}
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                      required: true,
                      error: !!fieldState.error,
                      helperText: fieldState.error?.message,
                      onBlur: field.onBlur,
                      inputRef: field.ref,
                    },
                  }}
                />
              )}
            />

            <TextField
              {...register("employee_id")}
              label="Employee ID"
              placeholder="Enter employee ID"
              required
              error={!!errors.employee_id}
              helperText={errors.employee_id?.message}
              slotProps={{
                htmlInput: {
                  inputMode: "numeric",
                },
              }}
            />
          </div>
        </fieldset>

        {mutation.isSuccess && (
          <Alert severity="success">
            Your certificate request has been submitted successfully.
          </Alert>
        )}

        {mutation.isError && (
          <Alert severity="error">
            Unable to submit your request. Please try again.
          </Alert>
        )}

        <div className={styles.actions}>
          <Button
            type="button"
            variant="outlined"
            onClick={handleReset}
            disabled={mutation.isPending}
          >
            Reset
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Submitting..." : "Submit request"}
          </Button>
        </div>
      </form>
    </Paper>
  );
}
