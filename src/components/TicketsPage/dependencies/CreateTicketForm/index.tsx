'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm, Controller, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { getSubTypesForType, TICKET_TYPES, type TicketType } from '@/constants/ticket-categories';
import { useCreateTicketMutation } from '@/services/ticket-api';
import {
  apiTicketPrioritySchema,
  createTicketSchema,
  type ApiTicketPriority,
  type CreateTicketFormValues,
} from '@/types/ticket';

const PRIORITIES = apiTicketPrioritySchema.options;
const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png']);

function getMutationErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null) {
    if ('data' in error) {
      const data = (error as { data: unknown }).data;
      if (typeof data === 'string' && data.length > 0) return data;
      if (typeof data === 'object' && data !== null && 'message' in data) {
        const message = (data as { message: unknown }).message;
        if (typeof message === 'string' && message.length > 0) return message;
      }
    }
    if ('message' in error) {
      const message = (error as { message: unknown }).message;
      if (typeof message === 'string' && message.length > 0) return message;
    }
  }
  return 'Failed to create ticket';
}

export default function CreateTicketForm() {
  const [create, { isLoading }] = useCreateTicketMutation();
  const [files, setFiles] = useState<File[]>([]);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateTicketFormValues>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: '',
      description: '',
      type: '',
      subType: '',
      priority: 'MEDIUM',
    },
  });

  const selectedType = useWatch({ control, name: 'type' }) ?? '';
  const subTypeOptions = getSubTypesForType(selectedType);

  const previewUrls = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  function handleFilesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    const invalid = selected.find((file) => !ACCEPTED_IMAGE_TYPES.has(file.type));
    if (invalid) {
      setFileError('Only JPEG and PNG images are allowed');
      setFiles([]);
      setFileInputKey((key) => key + 1);
      return;
    }
    setFileError(null);
    setFiles(selected);
  }

  async function onSubmit(values: CreateTicketFormValues) {
    setSubmitError(null);
    try {
      await create({ ...values, files }).unwrap();
      reset({
        title: '',
        description: '',
        type: '',
        subType: '',
        priority: 'MEDIUM',
      });
      setFiles([]);
      setFileError(null);
      setFileInputKey((key) => key + 1);
    } catch (error) {
      setSubmitError(getMutationErrorMessage(error));
    }
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        p: 3,
        bgcolor: 'background.paper',
        mb: 3,
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        New Ticket
      </Typography>

      <Stack spacing={2}>
        {submitError && (
          <Alert severity="error" onClose={() => setSubmitError(null)}>
            {submitError}
          </Alert>
        )}

        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Title"
              size="small"
              error={!!errors.title}
              helperText={errors.title?.message}
              fullWidth
            />
          )}
        />

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Description"
              size="small"
              multiline
              rows={3}
              error={!!errors.description}
              helperText={errors.description?.message}
              fullWidth
            />
          )}
        />

        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <FormControl size="small" fullWidth error={!!errors.type}>
              <InputLabel id="type-label">Type</InputLabel>
              <Select
                {...field}
                labelId="type-label"
                label="Type"
                onChange={(event) => {
                  field.onChange(event);
                  setValue('subType', '');
                }}
              >
                {TICKET_TYPES.map((ticketType: TicketType) => (
                  <MenuItem key={ticketType} value={ticketType}>
                    {ticketType}
                  </MenuItem>
                ))}
              </Select>
              {errors.type && <FormHelperText>{errors.type.message}</FormHelperText>}
            </FormControl>
          )}
        />

        <Controller
          name="subType"
          control={control}
          render={({ field }) => (
            <FormControl size="small" fullWidth error={!!errors.subType} disabled={!selectedType}>
              <InputLabel id="sub-type-label">Sub-type</InputLabel>
              <Select {...field} labelId="sub-type-label" label="Sub-type">
                {subTypeOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
              {errors.subType && <FormHelperText>{errors.subType.message}</FormHelperText>}
            </FormControl>
          )}
        />

        <Controller
          name="priority"
          control={control}
          render={({ field }) => (
            <FormControl size="small" fullWidth error={!!errors.priority}>
              <InputLabel id="priority-label">Priority</InputLabel>
              <Select {...field} labelId="priority-label" label="Priority">
                {PRIORITIES.map((p: ApiTicketPriority) => (
                  <MenuItem key={p} value={p} sx={{ textTransform: 'capitalize' }}>
                    {p.toLowerCase()}
                  </MenuItem>
                ))}
              </Select>
              {errors.priority && <FormHelperText>{errors.priority.message}</FormHelperText>}
            </FormControl>
          )}
        />

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
            Screenshot / image (optional — JPEG or PNG)
          </Typography>
          <input
            key={fileInputKey}
            type="file"
            multiple
            accept="image/jpeg,image/png"
            style={{ fontSize: 14 }}
            onChange={handleFilesChange}
          />
          {fileError && (
            <FormHelperText error sx={{ mt: 0.5 }}>
              {fileError}
            </FormHelperText>
          )}
          {files.length > 0 && (
            <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap', gap: 1 }}>
              {files.map((file, index) => (
                <Box key={`${file.name}-${file.lastModified}`} sx={{ textAlign: 'center' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                  <img
                    src={previewUrls[index]}
                    alt={file.name}
                    width={64}
                    height={64}
                    style={{ objectFit: 'cover', borderRadius: 4, display: 'block' }}
                  />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: 'block',
                      maxWidth: 72,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {file.name}
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="contained" disabled={isLoading} size="small">
            {isLoading ? 'Creating…' : 'Create Ticket'}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
