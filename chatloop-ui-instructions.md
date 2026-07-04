# Instruksi Modifikasi Website: ChatLoop Dashboard UI Clone

> **Prompt ini dirancang untuk digunakan dengan Codex (OpenAI) atau Gemini (Google).**
> Paste seluruh isi file ini sebagai prompt awal, lalu ikuti dengan kode website kamu yang ingin dimodifikasi.

---

## 1. Konteks & Tujuan

Ubah tampilan website/dashboard yang sudah ada menjadi mirip dengan **ChatLoop — WhatsApp AI Assistant Dashboard**. Dashboard ini adalah panel admin berbasis **React + Material UI (MUI v5+)** dengan layout sidebar kiri + konten utama. Bahasa UI menggunakan **Bahasa Indonesia**.

---

## 2. Tech Stack yang Digunakan

- **Framework**: React (dengan Vite, terlihat dari `/assets/index-*.js` bundling pattern)
- **UI Library**: Material UI (MUI) v5+ (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`)
- **Styling**: MUI `sx` prop + `css` utility (emotion CSS-in-JS), theme customization via `createTheme()`
- **Icons**: `@mui/icons-material` — semua ikon menggunakan MUI SvgIcon
- **Routing**: React Router (kemungkinan besar)
- **Alert/Dialog**: SweetAlert2 (`sweetalert2` — terlihat dari `--swal2-*` CSS variables)
- **Security**: Cloudflare Turnstile (captcha)
- **Analytics**: Facebook Pixel (`fbevents.js`)

---

## 3. Layout Utama (Global Structure)

```
+-------------------+----------------------------------------+
|                   |                                        |
|   LEFT SIDEBAR    |           MAIN CONTENT AREA            |
|   (Drawer)        |                                        |
|   width: ~250px   |           flex: 1                      |
|                   |                                        |
|   - Logo/Brand    |   - Page Header (judul + subtitle)     |
|   - User Info     |   - Content Cards                      |
|   - CS Selector   |   - Grid Layout (MUI Grid)             |
|   - Navigation    |                                        |
|   - User Actions  |                                        |
|                   |                                        |
+-------------------+----------------------------------------+
```

- **Container**: Full viewport height (`100vh`), `display: flex`, `overflow: hidden`
- **Sidebar**: `Paper` component dengan `elevation={1}`, fixed/positioned di kiri, scrollable
- **Main**: `Box` dengan `flex: 1`, scrollable, padding untuk konten
- **Tidak ada header/topbar global** — navigasi sepenuhnya di sidebar

---

## 4. Sidebar (Left Drawer) — Detail Komponen

### 4.1 Header Sidebar (Brand Area)

```
+-----------------------------------+
| [☰]  [Logo IMG]  ChatLoop         |
|                    admin           |
+-----------------------------------+
```

- **Tombol hamburger** (`MenuIcon`): `IconButton` size `small`, posisi kiri atas
- **Logo**: `<img>` dengan `width: 40px; height: 40px; flex-shrink: 0`, logo bulat/ikon brand
- **Brand name**: `Typography` variant `body1`, teks "ChatLoop", font-weight bold
- **User role**: `Typography` variant `caption`, teks "admin", warna abu-abu
- Layout: `Stack` horizontal, `alignItems: center`, gap kecil

### 4.2 Customer Service Selector

```
+-----------------------------------+
| Customer Service [▼]              |
| cs aisyah                         |
+-----------------------------------+        [+ Tambah]  [🗑️]
```

- **Dropdown**: `Select` component, `size="small"`, `variant="outlined"`, `fullWidth`
  - `InputLabel`: "Customer Service"
  - `MenuItem` terpilih: "cs aisyah"
- **Tombol "Tambah"**: `Button` variant `outlined`, size `small`, color `primary`, `fullWidth`
  - Icon: `AddIcon` (startIcon)
- **Tombol hapus**: `IconButton` size `small`, color `error` (ikon delete/trash)
- Layout: `Stack` vertikal, gap kecil, dalam container Box

### 4.3 Navigasi Menu

Navigasi dikelompokkan dalam kategori dengan **label kategori** menggunakan `Typography` variant `caption` (warna abu-abu, uppercase/small caps, font-size lebih kecil).

**Struktur Menu:**

```
[🏠 Dashboard]           ← Button contained, color primary (active state)
  Percakapan             ← Label kategori (Typography caption)
  [📥 Inbox]             ← Button text
  [👤 Kontak]            ← Button text
  [❓ Butuh CS]           ← Button text
  AI & Otomasi           ← Label kategori
  [🤖 Asisten AI]        ← Button text
  [💬 Auto-Reply]        ← Button text
  [📄 Template]          ← Button text
  [🧪 Simulasi AI]       ← Button text
  Grup                   ← Label kategori
  [🛡️ Anti-Spam Grup]    ← Button text
  Kampanye               ← Label kategori
  [📢 Blast]             ← Button text
  [📅 Jadwal Blast]      ← Button text
  [📱 Status / Story]    ← Button text
  [🔄 Follow-up]         ← Button text
  Akun                   ← Label kategori
  [⚙️ Pengaturan]        ← Button text
```

**Menu Item Styling:**
- **Active item** (Dashboard): `Button` variant `contained`, size `small`, color `primary`, `disableElevation`
- **Inactive item**: `Button` variant `text`, size `small`, color `primary`, `disableElevation`
- Semua item memiliki `startIcon` (MUI Icon)
- `fullWidth: true`
- `justifyContent: flexStart` (rata kiri)
- Font-size kecil (size `small`)

**Menu Category Label:**
- `Typography` variant `caption`
- Warna abu-abu/secondary
- Padding kiri (sesuaikan dengan indentasi menu item)
- `textTransform: uppercase` atau `fontWeight: 600`
- Bukan button, hanya label teks

**Divider**: `Divider` `fullWidth` di bawah selector CS area

### 4.4 Bottom Actions (User Menu)

```
+-----------------------------------+
| [👤 Profil]                       |
| [🚪 Logout]                       |
+-----------------------------------+
```

- "Profil": `Button` variant `text`, size `small`, color `primary`
  - Icon: `PersonIcon` atau `AccountCircleIcon`
- "Logout": `Button` variant `text`, size `small`, color `error` (MERAH)
  - Icon: `LogoutIcon`
- Posisi di bagian paling bawah sidebar
- Dipisahkan dari menu navigasi oleh ruang kosong/spacer (`flex: 1` di container)

---

## 5. Halaman Dashboard (Main Content) — Detail Komponen

### 5.1 Page Header

```
Dashboard · cs aisyah
```

- "Dashboard": `Typography` variant `h5`, font-weight bold
- "· cs aisyah": `Typography` variant `body1`, warna abu-abu/secondary
- Layout: `Stack` horizontal inline, `alignItems: baseline`, gap kecil

### 5.2 Card: WhatsApp Belum Tertaut

```
+--------------------------------------------------+
|  [📱 Ikon besar]                                  |
|  WhatsApp belum tertaut                           |
|  Tautkan WhatsApp untuk mulai menerima dan         |
|  membalas pesan pelanggan secara otomatis.        |
|  [WhatsApp] Tautkan WhatsApp                      |
+--------------------------------------------------+
```

- Container: `Card` (`Paper` elevation `0`, no shadow)
- Content: `CardContent`
- Layout: `Stack` vertikal, `alignItems: center`, `textAlign: center`
- Ikon: SVG besar ( WhatsApp / Phone icon), warna primary atau green
- Judul: `Typography` variant `subtitle1`, font-weight medium/bold
- Deskripsi: `Typography` variant `body2`, warna secondary
- Tombol: `Button` variant `contained`, size `large`, color `success` (HIJAU)
  - Icon: `WhatsAppIcon` (startIcon)
  - Teks: "Tautkan WhatsApp"

### 5.3 Card: Status & Kontrol

```
+--------------------------------------------------+
|  [Offline] [AI mati] [active]                     |
|                                                   |
|  +------------------+  +------------------+      |
|  | 🔴 Offline       |  | 👥 1/2           |      |
|  | Status           |  | CS terkoneksi    |      |
|  +------------------+  +------------------+      |
|                                                   |
|  AI mati - balasan manual oleh Customer Service   |
|  [toggle switch OFF]                              |
|                                                   |
|  ⚠️ Sebelum mengaktifkan Balasan AI, lengkapi     |
|  Persona atau Pengetahuan di menu Asisten AI.     |
|  [Buka Asisten AI]                                |
+--------------------------------------------------+
```

**Status Chips Row:**
- Layout: `Stack` horizontal, gap kecil, `flexWrap: wrap`
- Chip 1: `Chip` variant `filled`, size `small`, color `error` (MERAH) → "Offline"
- Chip 2: `Chip` variant `outlined`, size `small`, color `default` → "AI mati"
- Chip 3: `Chip` variant `outlined`, size `small`, color `success` (HIJAU) → "active"

**Stats Cards Grid:**
- Container: `Grid` container, spacing `1` (8px), `direction: row`
- Grid item 1: `xs: 6, sm: 6` — Card "Offline / Status"
- Grid item 2: `xs: 6, sm: 6` — Card "1/2 / CS terkoneksi"
- Setiap stat card:
  - Container: `Paper` variant `outlined`, `rounded`
  - Ikon kecil di atas (SVG, warna sesuai status)
  - Nilai: `Typography` variant `body1`, font-weight medium/bold
  - Label: `Typography` variant `caption`, warna abu-abu/secondary

**AI Toggle Section:**
- Deskripsi: `Typography` variant `body2`
- Toggle: `Switch` size `medium`, color `success` (hijau saat ON), default OFF
- Layout: `Stack` horizontal, `justifyContent: space-between`, `alignItems: center`

**Warning Alert:**
- Komponen: `Alert` severity `warning`, variant `standard`
- Pesan: "Sebelum mengaktifkan Balasan AI, lengkapi Persona atau Pengetahuan di menu Asisten AI."
- Tombol aksi: `Button` variant `contained`, size `small`, color `primary` → "Buka Asisten AI"

### 5.4 Content Grid Layout

- Container utama: `Grid` container, spacing `1.5` (12px)
- Card WhatsApp: `Grid` item `xs: 12` (full width)
- Card Status: `Grid` item `xs: 12` (full width)
- Di dalam Card Status, nested Grid `spacing: 1` untuk stat cards

---

## 6. Color Palette & Theming

Buat MUI theme dengan konfigurasi berikut:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',    // Biru MUI default atau custom brand color
    },
    success: {
      main: '#2e7d32',    // Hijau untuk tombol WhatsApp & toggle
    },
    error: {
      main: '#d32f2f',    // Merah untuk chip Offline & tombol Logout
    },
    warning: {
      main: '#ed6c02',    // Oranye untuk alert peringatan
    },
    background: {
      default: '#f5f5f5', // Abu-abu terang untuk background utama
      paper: '#ffffff',   // Putih untuk card/paper
    },
    text: {
      secondary: '#6e7881', // Abu-abu untuk caption/label
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',     // Tidak ada uppercase otomatis
          borderRadius: '8px',       // Border radius sedang
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',      // Card corner radius
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',         // Flat card design (elevation 0)
          borderRadius: '12px',
        },
      },
    },
  },
});
```

### Warna Spesifik per Komponen:

| Komponen | Properti | Warna |
|----------|----------|-------|
| Sidebar | Background | `#ffffff` (putih) |
| Sidebar | Shadow | `elevation: 1` (box-shadow halus) |
| Background halaman | Background | `#f5f5f5` (abu-abu terang) |
| Chip "Offline" | `color="error"`, `variant="filled"` | Merah solid |
| Chip "AI mati" | `color="default"`, `variant="outlined"` | Abu-abu outline |
| Chip "active" | `color="success"`, `variant="outlined"` | Hijau outline |
| Tombol "Tautkan WhatsApp" | `color="success"`, `variant="contained"` | Hijau solid |
| Tombol "Logout" | `color="error"` | Merah |
| Switch toggle | `color="success"` | Hijau saat ON |
| Alert warning | `severity="warning"` | Oranye/kuning |
| Menu label kategori | Typography caption | `#6e7881` (abu-abu) |
| Stat card | Paper `variant="outlined"` | Border abu-abu |

---

## 7. Spesifikasi Tipografi

| Elemen | Variant | Size | Weight | Warna |
|--------|---------|------|--------|-------|
| Brand "ChatLoop" | `body1` | ~16px | 700 (bold) | Hitam |
| User role "admin" | `caption` | ~12px | 400 | Abu-abu |
| Page title "Dashboard" | `h5` | ~24px | 700 | Hitam |
| Subtitle "· cs aisyah" | `body1` | ~16px | 400 | Abu-abu |
| Card title | `subtitle1` | ~16px | 500 | Hitam |
| Card description | `body2` | ~14px | 400 | Abu-abu |
| Menu item | (inherited from Button small) | ~14px | 500 | Primary |
| Menu category label | `caption` | ~12px | 600 | Abu-abu |
| Stat value | `body1` | ~16px | 500 | Hitam |
| Stat label | `caption` | ~12px | 400 | Abu-abu |
| Alert text | `body2` | ~14px | 400 | Dark |

---

## 8. Spesifikasi Ikon (MUI Icons)

Gunakan ikon dari `@mui/icons-material`. Berikut mapping yang dibutuhkan:

| Fungsi | Icon Name | Catatan |
|--------|-----------|---------|
| Hamburger menu | `MenuIcon` | |
| Tambah CS | `AddIcon` | |
| Hapus CS | `DeleteOutlineIcon` atau `CloseIcon` | color error |
| Dashboard | `DashboardIcon` atau `HomeIcon` | |
| Inbox | `InboxIcon` | |
| Kontak | `ContactsIcon` atau `PeopleIcon` | |
| Butuh CS | `SupportAgentIcon` atau `HelpOutlineIcon` | |
| Asisten AI | `SmartToyIcon` atau `PsychologyIcon` | |
| Auto-Reply | `ReplyIcon` atau `AutoFixHighIcon` | |
| Template | `DescriptionIcon` atau `TextSnippetIcon` | |
| Simulasi AI | `ScienceIcon` atau `BugReportIcon` | |
| Anti-Spam Grup | `ShieldIcon` atau `SecurityIcon` | |
| Blast | `CampaignIcon` | |
| Jadwal Blast | `ScheduleIcon` atau `EventIcon` | |
| Status/Story | `PhotoLibraryIcon` atau `StoriesIcon` | |
| Follow-up | `LoopIcon` atau `ReplayIcon` | |
| Pengaturan | `SettingsIcon` | |
| Profil | `PersonIcon` atau `AccountCircleIcon` | |
| Logout | `LogoutIcon` | color error |
| WhatsApp | `WhatsAppIcon` (dari `react-icons/fa6`) | Untuk tombol besar |
| Status Offline | `CircleIcon` (warna merah) | |
| CS connected | `PeopleIcon` atau `GroupIcon` | |

---

## 9. Spacing & Sizing

### Sidebar
- Width: `260-280px` (approximate)
- Padding internal: `16px`
- Gap antar elemen: `8-12px`
- Menu item height: `32-36px`
- Menu item padding: `6px 12px`

### Main Content
- Padding: `24px`
- Card padding (CardContent): `16-24px`
- Grid spacing: `12px` (spacing `1.5`)
- Nested grid spacing: `8px` (spacing `1`)

### Cards
- Border radius: `12px`
- Box shadow: `none` (flat design) atau sangat halus
- Stat card: minimal padding, `16px` vertical

### Buttons
- Border radius: `8px`
- Small button height: ~32px
- Large button height: ~40-48px
- `disableElevation: true` (tanpa shadow)
- `textTransform: 'none'`

---

## 10. Responsivitas

- **Desktop (≥960px)**: Sidebar tetap terlihat (persistent), main content di kanan
- **Tablet (600-959px)**: Sidebar bisa jadi collapsible/drawer, toggle via hamburger
- **Mobile (<600px)**: Sidebar hidden, muncul sebagai temporary drawer saat hamburger diklik
- Gunakan MUI `useMediaQuery` atau `Breakpoint` untuk responsive behavior
- Stat cards: `xs: 6, sm: 6` → 2 kolom di semua ukuran
- Full-width cards: `xs: 12`

---

## 11. Implementasi React — Struktur Komponen

```
src/
├── theme.js                    # MUI theme configuration
├── App.jsx                     # Layout utama (Sidebar + Content)
├── components/
│   ├── Sidebar/
│   │   ├── SidebarBrand.jsx    # Logo + brand name + user info
│   │   ├── CSSelector.jsx      # Customer Service dropdown
│   │   ├── NavMenu.jsx         # Navigation menu dengan grouping
│   │   └── UserActions.jsx     # Profil + Logout
│   ├── Dashboard/
│   │   ├── WhatsAppConnectCard.jsx  # Card "Tautkan WhatsApp"
│   │   ├── StatusCard.jsx           # Card status + stats + toggle
│   │   └── StatCard.jsx             # Individual stat card
│   └── common/
│       └── StatusChips.jsx     # Row of status chips
├── pages/
│   └── DashboardPage.jsx       # Halaman dashboard utama
└── layouts/
    └── MainLayout.jsx          # Sidebar + Content wrapper
```

---

## 12. Contoh Kode Inti

### 12.1 Theme Setup (`theme.js`)

```javascript
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    success: { main: '#2e7d32' },
    error: { main: '#d32f2f' },
    warning: { main: '#ed6c02' },
    background: { default: '#f5f5f5', paper: '#ffffff' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', borderRadius: '8px' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: 'none', borderRadius: '12px' },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: '12px' },
      },
    },
  },
});

export default theme;
```

### 12.2 Main Layout (`MainLayout.jsx`)

```jsx
import { Box, Paper, Stack, Divider } from '@mui/material';
import { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function MainLayout({ children }) {
  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Paper
        elevation={1}
        sx={{
          width: 280,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'auto',
        }}
      >
        <Sidebar />
      </Paper>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          bgcolor: 'background.default',
          p: 3,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
```

### 12.3 Sidebar Navigation (`NavMenu.jsx`)

```jsx
import { Box, Typography, Button, Stack } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Inbox as InboxIcon,
  Contacts as ContactsIcon,
  SupportAgent as SupportAgentIcon,
  SmartToy as SmartToyIcon,
  Reply as ReplyIcon,
  Description as DescriptionIcon,
  Science as ScienceIcon,
  Security as SecurityIcon,
  Campaign as CampaignIcon,
  Schedule as ScheduleIcon,
  PhotoLibrary as PhotoLibraryIcon,
  Replay as ReplayIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

const menuGroups = [
  {
    label: 'Percakapan',
    items: [
      { text: 'Inbox', icon: <InboxIcon />, path: '/inbox' },
      { text: 'Kontak', icon: <ContactsIcon />, path: '/contacts' },
      { text: 'Butuh CS', icon: <SupportAgentIcon />, path: '/need-cs' },
    ],
  },
  {
    label: 'AI & Otomasi',
    items: [
      { text: 'Asisten AI', icon: <SmartToyIcon />, path: '/ai-assistant' },
      { text: 'Auto-Reply', icon: <ReplyIcon />, path: '/auto-reply' },
      { text: 'Template', icon: <DescriptionIcon />, path: '/templates' },
      { text: 'Simulasi AI', icon: <ScienceIcon />, path: '/ai-simulation' },
    ],
  },
  {
    label: 'Grup',
    items: [
      { text: 'Anti-Spam Grup', icon: <SecurityIcon />, path: '/anti-spam' },
    ],
  },
  {
    label: 'Kampanye',
    items: [
      { text: 'Blast', icon: <CampaignIcon />, path: '/blast' },
      { text: 'Jadwal Blast', icon: <ScheduleIcon />, path: '/blast-schedule' },
      { text: 'Status / Story', icon: <PhotoLibraryIcon />, path: '/status-story' },
      { text: 'Follow-up', icon: <ReplayIcon />, path: '/follow-up' },
    ],
  },
  {
    label: 'Akun',
    items: [
      { text: 'Pengaturan', icon: <SettingsIcon />, path: '/settings' },
    ],
  },
];

export default function NavMenu({ activePath, onNavigate }) {
  return (
    <Box sx={{ flex: 1, overflow: 'auto', py: 1 }}>
      {/* Dashboard (selalu tampil pertama, terpisah dari grup) */}
      <Button
        variant="contained"
        color="primary"
        size="small"
        disableElevation
        fullWidth
        startIcon={<DashboardIcon />}
        onClick={() => onNavigate('/dashboard')}
        sx={{ justifyContent: 'flex-start', mb: 0.5 }}
      >
        Dashboard
      </Button>

      {menuGroups.map((group) => (
        <Box key={group.label} sx={{ mt: 1 }}>
          <Typography
            variant="caption"
            sx={{ px: 2, color: 'text.secondary', fontWeight: 600 }}
          >
            {group.label}
          </Typography>
          {group.items.map((item) => (
            <Button
              key={item.text}
              variant="text"
              color="primary"
              size="small"
              disableElevation
              fullWidth
              startIcon={item.icon}
              onClick={() => onNavigate(item.path)}
              sx={{
                justifyContent: 'flex-start',
                ...(activePath === item.path && {
                  bgcolor: 'primary.light',
                  fontWeight: 600,
                }),
              }}
            >
              {item.text}
            </Button>
          ))}
        </Box>
      ))}
    </Box>
  );
}
```

### 12.4 WhatsApp Connect Card

```jsx
import { Card, CardContent, Stack, Typography, Button } from '@mui/material';
import { WhatsApp } from '@mui/icons-material';

export default function WhatsAppConnectCard() {
  return (
    <Card>
      <CardContent>
        <Stack alignItems="center" textAlign="center" spacing={2}>
          <WhatsApp sx={{ fontSize: 64, color: 'success.main' }} />
          <Typography variant="subtitle1" fontWeight={600}>
            WhatsApp belum tertaut
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Tautkan WhatsApp untuk mulai menerima dan membalas pesan
            pelanggan secara otomatis.
          </Typography>
          <Button
            variant="contained"
            color="success"
            size="large"
            disableElevation
            startIcon={<WhatsApp />}
          >
            Tautkan WhatsApp
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
```

### 12.5 Status Card dengan Chips, Stats, dan Toggle

```jsx
import {
  Card, CardContent, Stack, Typography, Chip, Switch,
  Alert, Button, Grid, Paper, Box,
} from '@mui/material';
import { Circle, People, WarningAmber } from '@mui/icons-material';

export default function StatusCard() {
  const [aiEnabled, setAiEnabled] = useState(false);

  return (
    <Card>
      <CardContent>
        {/* Status Chips */}
        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
          <Chip label="Offline" color="error" size="small" variant="filled" />
          <Chip label="AI mati" size="small" variant="outlined" />
          <Chip label="active" color="success" size="small" variant="outlined" />
        </Stack>

        {/* Stats Grid */}
        <Grid container spacing={1} sx={{ mb: 2 }}>
          <Grid item xs={6} sm={6}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Circle sx={{ fontSize: 20, color: 'error.main' }} />
              <Typography variant="body1" fontWeight={500}>Offline</Typography>
              <Typography variant="caption" color="text.secondary">Status</Typography>
            </Paper>
          </Grid>
          <Grid item xs={6} sm={6}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <People sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Typography variant="body1" fontWeight={500}>1/2</Typography>
              <Typography variant="caption" color="text.secondary">CS terkoneksi</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* AI Toggle */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 2 }}
        >
          <Typography variant="body2">
            AI mati - balasan manual oleh Customer Service
          </Typography>
          <Switch
            checked={aiEnabled}
            onChange={(e) => setAiEnabled(e.target.checked)}
            color="success"
          />
        </Stack>

        {/* Warning Alert */}
        <Alert severity="warning" action={
          <Button size="small" color="primary" variant="contained" disableElevation>
            Buka Asisten AI
          </Button>
        }>
          Sebelum mengaktifkan Balasan AI, lengkapi Persona atau Pengetahuan
          di menu Asisten AI.
        </Alert>
      </CardContent>
    </Card>
  );
}
```

---

## 13. Instruksi Penting untuk AI Coding Assistant

Ketika memodifikasi website yang sudah ada, ikuti panduan berikut:

1. **Jangan mengubah logika bisnis yang sudah ada** — fokus hanya pada tampilan UI/UX
2. **Gunakan MUI components** — jangan buat custom CSS dari nol, manfaatkan `sx` prop
3. **Flat design** — card tidak memiliki shadow (`elevation: 0`), kecuali sidebar (`elevation: 1`)
4. **Bahasa Indonesia** — semua label teks dalam Bahasa Indonesia, bukan English
5. **Konsisten menggunakan `disableElevation`** pada semua Button
6. **Konsisten menggunakan `textTransform: 'none'`** — teks button tidak otomatis uppercase
7. **Responsive** — pastikan sidebar bisa collapse di mobile
8. **Warna Switch** — gunakan `color="success"` untuk toggle AI
9. **Chip variant** — perhatikan perbedaan `filled` vs `outlined` untuk status chips
10. **Grid spacing** — gunakan MUI Grid system, bukan custom flexbox untuk layout kartu

---

## 14. Dependencies yang Dibutuhkan

```json
{
  "@mui/material": "^5.x atau ^6.x",
  "@mui/icons-material": "^5.x atau ^6.x",
  "@emotion/react": "^11.x",
  "@emotion/styled": "^11.x",
  "react": "^18.x atau ^19.x",
  "react-router-dom": "^6.x",
  "sweetalert2": "^11.x"
}
```

---

## 15. Ringkasan Visual Reference

```
┌─────────────────────────────────────────────────────────┐
│ SIDEBAR (280px, white, elevation-1)                      │
│ ┌─────────────────────┐  ┌────────────────────────────┐ │
│ │ ☰  🟢 ChatLoop     │  │ MAIN CONTENT (#f5f5f5)     │ │
│ │    admin            │  │                            │ │
│ │                     │  │ Dashboard · cs aisyah       │ │
│ │ [Customer Service▼] │  │                            │ │
│ │ [＋ Tambah    ] [🗑]│  │ ┌────────────────────────┐ │ │
│ │                     │  │ │  📱                     │ │ │
│ │ ─────────────────── │  │ │  WhatsApp belum tertaut │ │ │
│ │ [🏠 Dashboard]     │  │ │  Tautkan WhatsApp...    │ │ │
│ │                     │  │ │  [🟢 Tautkan WhatsApp] │ │ │
│ │ Percakapan         │  │ └────────────────────────┘ │ │
│ │   [📥 Inbox]       │  │                            │ │
│ │   [👤 Kontak]      │  │ ┌────────────────────────┐ │ │
│ │   [❓ Butuh CS]     │  │ │ [Offline][AI mati][act]│ │ │
│ │                     │  │ │                        │ │ │
│ │ AI & Otomasi       │  │ │ ┌──────┐ ┌──────┐      │ │ │
│ │   [🤖 Asisten AI]  │  │ │ │🔴Off │ │👥1/2 │      │ │ │
│ │   [💬 Auto-Reply]  │  │ │ │Status│ │CS knk│      │ │ │
│ │   [📄 Template]    │  │ │ └──────┘ └──────┘      │ │ │
│ │   [🧪 Simulasi AI] │  │ │                        │ │ │
│ │                     │  │ │ AI mati...  [○─ OFF]  │ │ │
│ │ Grup               │  │ │                        │ │ │
│ │   [🛡️ Anti-Spam]   │  │ │ ⚠️ Lengkapi Persona... │ │ │
│ │                     │  │ │   [Buka Asisten AI]   │ │ │
│ │ Kampanye           │  │ └────────────────────────┘ │ │
│ │   [📢 Blast]       │  │                            │ │
│ │   [📅 Jadwal Blast]│  │                            │ │
│ │   [📱 Status]      │  │                            │ │
│ │   [🔄 Follow-up]   │  │                            │ │
│ │                     │  │                            │ │
│ │ Akun               │  │                            │ │
│ │   [⚙️ Pengaturan]  │  │                            │ │
│ │                     │  │                            │ │
│ │         (spacer)    │  │                            │ │
│ │ [👤 Profil]        │  │                            │ │
│ │ [🚪 Logout]        │  │                            │ │
│ └─────────────────────┘  └────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

*Dokumen ini dibuat berdasarkan analisis HTML/CSS dari website ChatLoop. Semua komponen, warna, spacing, dan struktur telah diekstrak dari source code asli.*