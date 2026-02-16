# Services Externes Requis

Ce document liste tous les services externes nécessaires pour CleanReader API et comment fournir les accès à Marco (AI dev).

---

## 🔑 Services Requis

### 1. AWS (Amazon Web Services)

**Utilisation:** Hosting Lambda functions + API Gateway

**Ce qui est nécessaire:**
- Compte AWS (gratuit)
- AWS CLI configuré localement
- Credentials dans `~/.aws/credentials`

**Setup:**

```bash
# Installer AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Configurer credentials
aws configure

# Entrer:
# - AWS Access Key ID: [ton access key]
# - AWS Secret Access Key: [ton secret key]
# - Default region: eu-west-1 (Paris)
# - Default output format: json
```

**Comment créer les credentials AWS:**

1. Va sur: https://console.aws.amazon.com/iam/
2. Users → Create User
3. Username: `cleanreader-deploy`
4. Attach policies: 
   - `AdministratorAccess` (pour SST, sera restreint après)
5. Security credentials → Create access key
6. Télécharge le CSV (contient Access Key + Secret)

**Pour me donner accès:**
```bash
# Option A: Partage le contenu de ~/.aws/credentials
cat ~/.aws/credentials

# Option B: Partage juste les keys
AWS_ACCESS_KEY_ID=AKIAxxxxxxxxxxx
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Coût:** 0€ (Free Tier: 1M Lambda requests/mois, 1M API Gateway calls/mois)

---

### 2. Supabase (Database + Auth)

**Utilisation:** PostgreSQL database + User authentication

**Ce qui est nécessaire:**
- Compte Supabase (gratuit)
- Project créé
- URL + API keys

**Setup:**

1. Va sur: https://supabase.com/dashboard
2. Sign up (GitHub/Google)
3. New Project:
   - Name: `cleanreader-api`
   - Database Password: [génère un fort]
   - Region: `eu-west-1` (Europe West - Ireland)
4. Attends 2 min (provisioning)

**Récupérer les credentials:**

1. Project Settings → API
2. Copie:
   - **Project URL:** `https://xxxxx.supabase.co`
   - **anon public key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (secret!)

**Pour me donner accès:**
```bash
# Ajoute ça dans .env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci... (KEEP SECRET)
```

**Schema Database:**

Je vais créer automatiquement via migration, mais si tu veux voir:

```sql
-- Dans Supabase SQL Editor
-- Tables: users, api_keys, usage_logs
-- (Je push le schema.sql bientôt)
```

**Coût:** 0€ (Free Tier: 500MB database, 50k auth users, 2GB bandwidth/mois)

---

### 3. Upstash Redis (Rate Limiting)

**Utilisation:** Rate limiting serverless (check requests/jour, requests/minute)

**Ce qui est nécessaire:**
- Compte Upstash (gratuit)
- Redis database créé

**Setup:**

1. Va sur: https://console.upstash.com/
2. Sign up (GitHub/Google)
3. Create Database:
   - Name: `cleanreader-ratelimit`
   - Type: Regional
   - Region: `eu-west-1` (Europe West - Ireland)
   - Eviction: No eviction
4. Create

**Récupérer les credentials:**

1. Database créé → Details tab
2. Copie:
   - **UPSTASH_REDIS_REST_URL:** `https://xxxxx.upstash.io`
   - **UPSTASH_REDIS_REST_TOKEN:** `Axxxxxxxxxxxxxx`

**Pour me donner accès:**
```bash
# Ajoute ça dans .env
UPSTASH_REDIS_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_TOKEN=Axxxxxxxxxxxxxx
```

**Coût:** 0€ (Free Tier: 10k commands/jour, largement suffisant)

---

### 4. Axiom.co (Logs & Monitoring)

**Utilisation:** Logs des requêtes API + monitoring performance

**Ce qui est nécessaire:**
- Compte Axiom (gratuit)
- Dataset créé
- API token

**Setup:**

1. Va sur: https://app.axiom.co/
2. Sign up (GitHub/Google)
3. Create Dataset:
   - Name: `cleanreader-requests`
   - Description: API request logs
4. Settings → API Tokens → Create Token
   - Name: `cleanreader-api`
   - Permissions: Ingest + Query
5. Copy token

**Pour me donner accès:**
```bash
# Ajoute ça dans .env
AXIOM_TOKEN=xaat-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
AXIOM_DATASET=cleanreader-requests
```

**Coût:** 0€ (Free Tier: 500MB logs/mois, 30 jours retention)

---

### 5. Stripe (Payments) - OPTIONNEL pour MVP

**Utilisation:** Abonnements PRO (19$/mois)

**Ce qui est nécessaire:**
- Compte Stripe (gratuit)
- Test mode keys (pour dev)
- Webhook configuré

**Setup:**

1. Va sur: https://dashboard.stripe.com/register
2. Sign up
3. Mode: **Test** (en haut à droite, toggle "Test mode")
4. Developers → API Keys:
   - **Publishable key:** `pk_test_xxxxx`
   - **Secret key:** `sk_test_xxxxx`

**Webhook (plus tard):**
1. Developers → Webhooks → Add endpoint
2. Endpoint URL: `https://api.cleanreader.dev/webhook/stripe`
3. Events: `checkout.session.completed`, `customer.subscription.deleted`

**Pour me donner accès:**
```bash
# Ajoute ça dans .env
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx (après webhook setup)
```

**Coût:** 0€ (pas de frais setup, 2.9% + 0.30€ par transaction seulement)

---

## 📋 Résumé Accès Requis

### Priorité 1 (Nécessaires pour dev/test):
- [x] AWS credentials (Access Key + Secret)
- [x] Supabase (URL + anon key + service_role key)
- [x] Upstash Redis (URL + token)

### Priorité 2 (Optionnels pour MVP):
- [ ] Axiom.co (token + dataset) - Peut être ajouté après
- [ ] Stripe (keys) - Seulement quand on implémente paiements

---

## 🔒 Sécurité

**NE JAMAIS:**
- Commit credentials dans Git
- Partager service_role key publiquement
- Utiliser prod keys en dev

**TOUJOURS:**
- Utiliser `.env` (gitignored)
- Rotate keys si leak
- Test mode Stripe pour dev

---

## 📤 Comment me Fournir les Accès

### Option A: Fichier .env (Recommandé)

Crée un fichier `.env` avec toutes les credentials et partage-le moi en message privé Telegram (je le copie dans le projet).

```bash
# .env
AWS_ACCESS_KEY_ID=AKIAxxxxxxxxxxx
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...

UPSTASH_REDIS_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_TOKEN=Axxxxxxxxxxxxxx

AXIOM_TOKEN=xaat-xxxxxxxx (optionnel)
AXIOM_DATASET=cleanreader-requests

# Stripe (optionnel pour MVP)
STRIPE_SECRET_KEY=sk_test_xxxxx
```

### Option B: Message Formaté

Envoie-moi les credentials en message Telegram formaté:

```
🔑 CLEANREADER CREDENTIALS

AWS:
- Access Key: AKIAxxxxxxxxxxx
- Secret: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

Supabase:
- URL: https://xxxxx.supabase.co
- Anon Key: eyJhbGci...
- Service Key: eyJhbGci...

Upstash:
- URL: https://xxxxx.upstash.io
- Token: Axxxxxxxxxxxxxx
```

---

## ⏰ Timeline Setup Services

**Aujourd'hui (prioritaire):**
- AWS credentials (5 min)
- Supabase project (5 min)
- Upstash Redis (3 min)

**Cette semaine (optionnel):**
- Axiom.co (2 min)
- Stripe test mode (3 min)

**Total time:** 15-20 minutes pour setup complet

---

## 🆘 Support Setup

Si tu bloques sur un service, ping-moi et je te guide step-by-step avec screenshots.

Services les plus simples dans l'ordre:
1. Upstash (3 clics)
2. Supabase (4 clics)
3. Axiom (2 clics)
4. AWS (5 min config CLI)
5. Stripe (simple mais pas urgent)
