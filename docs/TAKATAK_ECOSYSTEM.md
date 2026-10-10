# R2F in the GROUPE TAKATAK ecosystem

## Product role

R2F RAPIDE2FIX is the customer-facing acquisition product for property-service needs: renovation, plumbing, electrical, cleaning, HVAC, roofing, maintenance, emergencies and other residential or approved commercial needs.

R2F does not become the ecosystem brain.

## Authority map

| Capability | Authority |
| --- | --- |
| R2F website/app UX | `takatakca/r2fca` |
| Master identity/orchestration | `takatakca/takatak-v1` |
| Master lead/project provenance | `takatakca/takatak-v1` |
| Professional opportunity experience | FLEXS |
| Local business/category/service-area discovery | QMAPS |
| R2F business-specific frontend states | `takatakca/r2fca` |

## Mandatory topology

```text
R2F frontend
  -> TAKATAK versioned API
     -> TAKATAK master lead/project
     -> authorized routing
        -> QMAPS matching adapter
        -> FLEXS opportunity adapter
        -> approved internal/affiliate destination
```

No direct R2F -> QMAPS database access.
No direct R2F -> FLEXS database access.
No sibling product becomes a second master identity or global system of record.

## Product independence

R2F remains independently deployable and keeps its own public branding and customer journey. The TAKATAK central dashboard must not automatically inherit R2F-specific menus or operational screens.
