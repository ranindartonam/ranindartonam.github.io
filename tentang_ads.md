# Tentang Iklan (Ads)

## 1. Posisi iklan di tema

| Nama | Letak | Ukuran placeholder |
|---|---|---|
| `mid` | Tengah konten | 728 × 90 |
| `rail` | Samping kanan | 300 × 600 |
| `anchor` | Bar menempel di bawah layar | 970 × 90 |

Halaman tool yang belum ada isinya tidak menampilkan iklan.

## 2. Menonaktifkan placeholder (kondisi sekarang)

Di `hugo.toml`:

```toml
[params]
  ads = false             # iklan asli mati
  adPlaceholder = false   # true = tampilkan kotak REKLAMA saat preview
  adClient = ""
```

`ads = true` mengaktifkan iklan asli, apa pun nilai `adPlaceholder`. Placeholder tidak pernah tampil di hasil `hugo --minify`.

## 3. Isi `layouts/partials/ad.html`

Versi ini sudah mendukung ID unit iklan. Ganti seluruh isi file dengan kode berikut:

```go-html-template
{{ $p := .page }}
{{ $c := .c }}
{{ $full := or $p.IsHome (eq $p.Kind "section") (gt (len $p.Content) 0) }}
{{ $preview := and hugo.IsServer site.Params.adPlaceholder }}
{{ if and $full (or (and site.Params.ads (index (site.Params.adSlots | default dict) $c)) $preview) }}
  {{ $size := "728 × 90" }}
  {{ if eq $c "rail" }}{{ $size = "300 × 600" }}{{ end }}
  {{ if eq $c "anchor" }}{{ $size = "970 × 90" }}{{ end }}
  {{ if eq $c "anchor" }}<div class="anchor-bar">{{ end }}
  <div class="ad {{ $c }}">
    {{ if site.Params.ads }}
      <ins class="adsbygoogle" data-ad-client="{{ site.Params.adClient }}" data-ad-slot="{{ index site.Params.adSlots $c }}"></ins>
    {{ else }}
      <span>REKLAMA</span>
      <span>{{ $size }}</span>
      {{ if ne $c "anchor" }}Miejsce na baner reklamowy{{ end }}
    {{ end }}
  </div>
  {{ if eq $c "anchor" }}
    <button type="button" aria-label="Zamknij reklamę">
      {{ partial "icon.html" "x" }}
    </button>
    </div>
  {{ end }}
{{ end }}
```

Error `unterminated quoted string` berarti ada teks di dalam tanda kutip yang terpotong ke baris baru. Matikan format otomatis editor untuk file ini jika terjadi lagi.

## 4. Memasang AdSense

Script utama AdSense sudah dipasang otomatis oleh `baseof.html`. Anda hanya perlu memasukkan ID.

### a. Ambil ID

Di AdSense, buka **Ads → By ad unit**, buat unit **Display** untuk `mid` dan `rail`. Catat:

- `data-ad-client="ca-pub-..."` (ID penerbit)
- `data-ad-slot="..."` (ID unit iklan)

### b. Isi `hugo.toml`

Ganti angka contoh dengan ID Anda. `[params.adSlots]` harus berada setelah semua baris `[params]`.

```toml
[params]
  ads = true
  adPlaceholder = false
  adClient = "ca-pub-1234567890123456"
  popular = ["/calculator/percent/", "/emoji/list/", "/random/password/", "/test/keyboard/"]
  [params.adSlots]
    mid = "1111111111"
    rail = "2222222222"
```

Posisi tanpa ID slot tidak ditampilkan.

### c. Buat `static/ads.txt`

```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

Tulis `pub-`, tanpa `ca-`.

### d. Bar bawah (`anchor`)

Sebaiknya jangan diberi slot. AdSense membatasi unit manual yang menempel di layar (belum saya cek ke halaman kebijakannya). Gunakan **Auto ads → Anchor ads**.

## 5. Checklist sebelum `ads = true`

- [ ] Pesan persetujuan cookie dibuat di AdSense → **Privacy & messaging** (peraturan Eropa). Link "Ustawienia cookies" di footer muncul saat `ads = true`. Info: <https://support.google.com/adsense/answer/13554116?hl=en>
- [ ] `content/privacy-policy.md` diperbarui. Saat ini masih menyatakan tidak memakai cookie iklan.
- [ ] Bagian `[UZUPEŁNIJ]` di halaman kontak, privasi, dan regulamin sudah diisi.
- [ ] `static/ads.txt` sudah dibuat.
- [ ] Website sudah online dan disetujui AdSense. Iklan biasanya tidak muncul di `localhost`.
- [ ] Jangan mengklik iklan sendiri.

Jangan jalankan ulang `scripts/build.py` tanpa cadangan: script ini menghapus `content/`, termasuk perubahan pada `privacy-policy.md`.

---
Catatan: kode di dokumen ini belum diuji dengan Hugo.
