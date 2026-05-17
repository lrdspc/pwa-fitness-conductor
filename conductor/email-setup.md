# Configuração de Email - Supabase

## URLs do Projeto

| Serviço | URL |
|---------|-----|
| **App** | https://pwa-fitness-conductor.vercel.app |
| **Supabase** | https://pgrdfrsjjszadjtshdui.supabase.co |

## Configuração Automática

Execute o script de setup:
```bash
./scripts/supabase-setup.sh
```

Ou configure manualmente:
```bash
supabase secrets set NEXT_PUBLIC_SITE_URL="https://pwa-fitness-conductor.vercel.app"
```

---

## Configuração no Supabase Dashboard

### 1. URL Configuration (Obrigatório)
Acesse: **Authentication > URL Configuration**

| Configuração | Valor |
|--------------|-------|
| Site URL | https://pwa-fitness-conductor.vercel.app |
| Redirect URLs | https://pwa-fitness-conductor.vercel.app/auth/callback |

### 2. Email Provider
Acesse: **Authentication > Providers > Email**

| Configuração | Valor |
|--------------|-------|
| Site URL | https://pwa-fitness-conductor.vercel.app |
| Redirect URLs | https://pwa-fitness-conductor.vercel.app/auth/callback |

### 3. Template de Email Customizado (Opcional)

Para customizar o design do email de convite:

Acesse: **Authentication > Providers > Email > Templates**

#### Invite Email Template

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #000; font-family: 'Courier New', monospace;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #000; padding: 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #000; border: 4px solid #39FF14;">
          <!-- Header -->
          <tr>
            <td style="padding: 30px; text-align: center; border-bottom: 2px solid #39FF14;">
              <h1 style="margin: 0; color: #39FF14; font-family: Impact, sans-serif; font-size: 2.5rem; text-transform: uppercase;">
                PWA Fitness Conductor
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="color: #fff; font-size: 1.2rem; margin-bottom: 20px;">
                Olá! 👋
              </p>
              
              <p style="color: #fff; font-size: 1rem; margin-bottom: 20px;">
                Você foi convidado por um <strong>Personal Trainer</strong> para fazer parte do programa <strong>PWA Fitness Conductor</strong>.
              </p>
              
              <p style="color: #fff; font-size: 1rem; margin-bottom: 30px;">
                Este é o seu acesso para:
              </p>
              
              <ul style="color: #39FF14; font-size: 1rem; margin-bottom: 30px; padding-left: 20px;">
                <li>✅ Seguir seus treinos personalizados</li>
                <li>✅ Acompanhar sua evolução física</li>
                <li>✅ Comunicar diretamente com seu trainer</li>
                <li>✅ Receber notificações de novos treinos</li>
              </ul>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 30px 0;">
                    <a href="{{.ConfirmationURL}}" style="display: inline-block; background: #39FF14; color: #000; padding: 18px 40px; font-weight: bold; text-decoration: none; border: 3px solid #000; font-size: 1rem; text-transform: uppercase;">
                      Confirmar Meu Cadastro
                    </a>
                  </td>
                </tr>
              </table>
              
              <p style="color: #666; font-size: 0.85rem; margin-top: 30px;">
                Link expirará em 24 horas.<br>
                Se você não solicitou este email, ignore-o.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 20px; text-align: center; border-top: 2px solid #333;">
              <p style="color: #666; font-size: 0.8rem; margin: 0;">
                © 2026 PWA Fitness Conductor
              </p>
              <p style="color: #39FF14; font-size: 0.8rem; margin: 10px 0 0 0;">
                Brutal. Ousado. Resultados.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
```

## Fluxo de Convite de Aluno

1. **Treinador** acessa `/dashboard/trainer`
2. Preenche formulário com nome e email do aluno
3. **Sistema** chama `supabaseAdmin.auth.admin.inviteUserByEmail()`
4. **Supabase** envia email com link de confirmação
5. **Aluno** clica no link → `/auth/callback`
6. **Aluno** define sua senha
7. **Sistema** define papel como `student` e vincula ao trainer

## Variáveis de Ambiente

No Vercel (já configuradas):
```
NEXT_PUBLIC_SUPABASE_URL=https://pgrdfrsjjszadjtshdui.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xsFZU3loYiZsIL4zjuubPg_bNqoapKk
SUPABASE_SERVICE_ROLE_KEY=<secret>
NEXT_PUBLIC_SITE_URL=https://pwa-fitness-conductor.vercel.app
```

## Solução de Problemas

### Email não chega?
1. Verificar spam
2. Confirmar email correto
3. Verificar se SMTP está configurado (Authentication > SMTP)

### Link não funciona?
1. Confirmar Site URL em Authentication > URL Configuration
2. Adicionar URL à lista de Redirect URLs

### Redirect após login não funciona?
O código agora envia explicitamente o `emailRedirectTo`:
```typescript
options: {
  emailRedirectTo: `${siteUrl}/auth/callback`
}
```