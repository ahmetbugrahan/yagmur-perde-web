# Yağmur Perde ve Ev Tekstili

Next.js App Router ile hazırlanmış, Cloudflare Pages üzerinde statik olarak yayınlanabilen kurumsal web sitesi.

## Yerelde çalıştırma

```bash
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Statik build

```bash
npm run lint
npm run build
```

`next.config.ts` içindeki `output: "export"` ayarı nedeniyle build sonucu `out/` klasörüne üretilir. Bu klasör doğrudan statik hosting hizmetlerine yüklenebilir.

## Cloudflare Pages ile yayınlama

1. Projeyi kendi GitHub hesabınızda bir repoya gönderin.
2. Cloudflare Dashboard’da **Workers & Pages** → **Create application** → **Pages** → **Connect to Git** yolunu izleyin.
3. GitHub hesabınızı bağlayıp bu repoyu seçin.
4. Aşağıdaki build ayarlarını girin:

   | Ayar | Değer |
   | --- | --- |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Node.js version | `20` veya üzeri |

5. **Save and Deploy** düğmesine basın. İlk yayın sonunda Cloudflare size `*.pages.dev` adresi verir.
6. Kendi alan adınızı aldıktan sonra ilgili Pages projesinde **Custom domains** → **Set up a domain** seçeneğini kullanın. Cloudflare’ın gösterdiği DNS kaydını alan adı firmanızın DNS ekranına ekleyin.

Her `main` dalı güncellemesinde Cloudflare Git entegrasyonu otomatik olarak yeni bir build ve yayın oluşturur; ayrıca GitHub Actions gerekmez.

## Statik sürüm notu

Cloudflare Pages statik export sürümünde sunucu route’ları, Server Actions, cookie tabanlı yönetim paneli ve sunucu tarafı Gemini entegrasyonu çalışmaz. Bu sürümde kural tabanlı perde danışmanı kullanılmaya devam eder. Gemini veya site içi yönetim paneli tekrar istenirse Cloudflare Workers gibi güvenli bir sunucu katmanı eklenmelidir; API anahtarları asla tarayıcıya konulmamalıdır.
