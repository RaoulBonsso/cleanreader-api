# Services Requis - Version Simplifiée (100% Gratuit)

**Version:** MVP - Uniquement services gratuits essentiels

---

## 🎯 Services Nécessaires (2 seulement)

### 1. AWS (Amazon Web Services) - GRATUIT

**Utilisation:** Hosting API (Lambda + API Gateway)

**Pourquoi obligatoire:** C'est là que l'API tourne

**Coût:** 0€
- Free Tier: 1M Lambda requests/mois
- Free Tier: 1M API Gateway calls/mois
- On restera largement en-dessous

---

#### Setup AWS (5 minutes)

**Étape 1: Créer compte AWS**

1. Va sur: https://aws.amazon.com/
2. Clique "Create an AWS Account"
3. Remplis:
   - Email: `raoulbonsso@gmail.com` (ou ton email)
   - Nom compte: `CleanReader`
   - Password: [choisis un fort]
4. Informations contact:
   - Type: Personnel
   - Nom complet
   - Téléphone
   - Adresse
5. Carte bancaire (juste vérification, pas de charge):
   - Ils vont débiter 1€ puis rembourser immédiatement
   - C'est juste pour vérifier que t'es humain
6. Vérification téléphone (SMS code)
7. Plan: **Free** (gratuit)
8. Attends 5 min (activation compte)

**Étape 2: Créer Access Keys**

1. Va sur: https://console.aws.amazon.com/iam/
2. Users → "Create user"
3. Username: `cleanreader-deploy`
4. Next → Attach policies directly
5. Cherche et coche: `AdministratorAccess`
6. Create user
7. Clique sur le user créé
8. Security credentials → "Create access key"
9. Use case: "Application running outside AWS"
10. Next → Create access key
11. **IMPORTANT:** Télécharge le CSV (contient les credentials)

**Étape 3: Envoie-moi les credentials**

Dans le CSV téléchargé, tu as:
```
Access key ID: AKIAxxxxxxxxxx
Secret access key: xxxxxxxxxxxxxxxxxxxxxx
```

Envoie-moi ces 2 lignes (message privé Telegram).

---

### 2. Supabase - GRATUIT

**Utilisation:** Database PostgreSQL (stocker users, API keys, usage)

**Pourquoi obligatoire:** Pour gérer authentification + données

**Coût:** 0€
- Free Tier: 500MB database
- Free Tier: 50k auth users
- Largement suffisant pour démarrer

---

#### Setup Supabase (3 minutes)

**Étape 1: Créer compte**

1. Va sur: https://supabase.com/
2. Clique "Start your project"
3. Sign up avec GitHub (1 clic) OU email

**Étape 2: Créer projet**

1. Dashboard → "New Project"
2. Organisation: (créée auto si 1ère fois)
3. Remplis:
   - Name: `cleanreader-api`
   - Database Password: **IMPORTANT** - Génère un fort et SAUVEGARDE-LE
     - Exemple: `Xk9$mP2#vL8@qR5!nT3` (20+ caractères)
   - Region: `Europe West (Ireland)` - eu-west-1
   - Pricing Plan: **Free** (0$/mois)
4. Create new project
5. Attends 2 minutes (provisioning database)

**Étape 3: Récupérer credentials**

1. Project créé → Settings (icône engrenage)
2. API tab
3. Copie et envoie-moi:
   - **Project URL:** `https://xxxxx.supabase.co`
   - **anon public key:** (commence par `eyJhbGci...`)
   - **service_role key:** (secret, commence par `eyJhbGci...`)

---

## 📤 FORMAT POUR M'ENVOYER

**Copie ce template et remplis:**

```
🔑 CLEANREADER CREDENTIALS

=== AWS ===
Access Key ID: AKIAxxxxxxxxxx
Secret Access Key: xxxxxxxxxxxxxxxxxxxxxx

=== SUPABASE ===
Project URL: https://xxxxx.supabase.co
Anon Key: eyJhbGci...
Service Role Key: eyJhbGci... (KEEP SECRET)
Database Password: [ton password généré]
```

**Envoie ça en message Telegram et c'est bon!**

---

## ⏰ Temps Total Setup

- AWS: 5-8 minutes
- Supabase: 3-5 minutes
- **Total: 10-15 minutes max**

---

## 🆘 Si tu Bloques

Ping-moi à chaque étape et je te guide en temps réel avec screenshots si besoin.

**Ordre recommandé:**
1. Commence par Supabase (plus simple)
2. Puis AWS (un peu plus long)

---

## ✅ Après ça

Dès que je reçois les credentials, je peux:
- Continuer dev (database queries)
- Déployer sur AWS (tester en prod)
- Setup auto database schema

**On sera 100% opérationnels!** 🚀
