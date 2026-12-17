# Firestore schema

## members/{memberId} — readable by signed-in members
```json
{
  "name": "সদস্যের নাম",
  "photoUrl": "https://...",
  "status": "active"
}
```

## private_members/{memberId} — admin only
```json
{
  "address": "পূর্ণ ঠিকানা",
  "phone": "01XXXXXXXXX",
  "bloodGroup": "O+"
}
```

## admins/{uid} — provisioned by trusted owner only
```json
{
  "role": "admin",
  "active": true
}
```

## donations/{donationId} — admin read; backend write only
```json
{
  "amount": 500,
  "currency": "BDT",
  "status": "verified",
  "gateway": "pending",
  "createdAt": "server timestamp",
  "reference": "gateway transaction reference"
}
```

Do not store payment secrets, full card details, passwords, or unnecessary personal data.
