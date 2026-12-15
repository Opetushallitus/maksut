import React, { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
} from '@mui/material';
import {
  OphButton,
  ophColors,
  OphLink,
  OphTypography,
} from '@opetushallitus/oph-design-system';
import { useTranslations } from 'use-intl';
import CloseIcon from '@mui/icons-material/Close';
import Grid from '@mui/material/Grid2';
import { Origin, YkiarPrefix } from '../lib/types';

export default function MaksuTerms({
  linkChildren,
  onAgreeTerms,
  origin,
  isDecision,
  orderIdPrefix,
}: {
  linkChildren: ReactNode;
  onAgreeTerms: () => void;
  origin: Origin;
  isDecision?: boolean;
  orderIdPrefix?: string;
}) {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAgreeAndClose = () => {
    onAgreeTerms();
    setOpen(false);
  };

  let t;
  switch (origin) {
    case 'kkhakemusmaksu':
      t = useTranslations('KkHakemusmaksuTerms');
      break;
    case 'astu':
      t =
        orderIdPrefix === YkiarPrefix
          ? useTranslations('AstuYkiarMaksuTerms')
          : useTranslations('AstuMaksuTerms');
      break;
    case 'tutu':
      t = useTranslations('TutuMaksuTerms');
      break;
  }

  const title =
    origin === 'tutu'
      ? isDecision
        ? 'päätösTitle'
        : 'käsittelyTitle'
      : 'title';
  const body =
    origin === 'tutu' ? (isDecision ? 'päätösBody' : 'käsittelyBody') : 'body';

  return (
    <>
      <OphLink
        component={'button'}
        underline="hover"
        onClick={handleOpen}
        sx={{ translate: '0 -1px' }}
      >
        {linkChildren}
      </OphLink>
      <Dialog
        open={open}
        title={t(title)}
        scroll={'paper'}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        maxWidth="md"
      >
        <DialogTitle
          variant={'h1'}
          id="modal-modal-title"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {t(title)}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              color: ophColors.grey900,
              alignSelf: 'flex-start',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent id="modal-modal-description" sx={{ pt: 0, pr: 6 }}>
          {t.rich(body, {
            p: (chunks) => (
              <OphTypography variant={'body1'} sx={{ marginBottom: 2 }}>
                {chunks}
              </OphTypography>
            ),
            h2: (chunks) => (
              <OphTypography variant={'h2'}>{chunks}</OphTypography>
            ),
            ol: (chunks) => (
              <List component="ol" sx={{ listStyleType: 'decimal', pl: 5 }}>
                {chunks}
              </List>
            ),
            li: (chunks) => {
              const rivi = chunks?.toString();
              const alku = Number(rivi?.split('.')[0].trim());
              const loppu = rivi?.substring(rivi?.indexOf('.') + 1).trim();
              return (
                <ListItem value={alku} sx={{ display: 'list-item' }}>
                  <OphTypography variant={'body1'}>{loppu}</OphTypography>
                </ListItem>
              );
            },
          })}
          <Grid
            container
            spacing={2}
            justifyContent="flex-end"
            alignItems="flex-end"
            direction={{ xs: 'column-reverse', sm: 'row' }}
          >
            <Grid size={'auto'}>
              <OphButton onClick={handleClose} variant={'outlined'}>
                {t('sulje')}
              </OphButton>
            </Grid>
            <Grid size={'auto'}>
              <OphButton onClick={handleAgreeAndClose} variant={'contained'}>
                {t('nappi')}
              </OphButton>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>
    </>
  );
}
