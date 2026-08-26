# Plan Actualizado: Karene Beauty + Contabilidad

## Nuevas Tablas (Supabase)

### `transactions`
- `id` uuid pk
- `type` text not null CHECK (type IN ('income','expense'))
- `category` text not null
- `amount` numeric not null
- `date` date not null
- `description` text
- `client_id` uuid → clients (nullable, para ingresos vinculados)
- `service_id` uuid → services (nullable)
- `payment_method` text (efectivo/transferencia/tarjeta/otro)
- `created_at` timestamptz default now()

### `supplies` (insumos / stock)
- `id` uuid pk
- `name` text not null
- `category` text (colorante/shampoo/acondicionador/otro)
- `quantity` numeric not null default 0
- `unit` text (ml/g/unidad)
- `cost_per_unit` numeric
- `min_stock` numeric default 0
- `last_purchase_date` date
- `created_at` timestamptz default now()

### `supply_purchases`
- `id` uuid pk
- `supply_id` uuid → supplies
- `quantity` numeric not null
- `total_cost` numeric not null
- `purchase_date` date not null
- `supplier` text
- `created_at` timestamptz default now()

### `mobility_expenses` (viáticos)
- `id` uuid pk
- `date` date not null
- `distance_km` numeric
- `cost` numeric not null
- `description` text
- `client_id` uuid → clients (nullable)
- `visit_id` uuid → client_visits (nullable)
- `created_at` timestamptz default now()

## Nuevas Rutas
- `/contabilidad` → Dashboard contable: balance mensual, gráfico ingresos vs egresos, resumen por categoría, alertas de stock bajo.
- `/transacciones` → CRUD de ingresos y egresos con filtros por fecha y categoría.
- `/insumos` → Inventario de insumos + registro de compras + alertas de stock mínimo.
- `/viaticos` → Registro de viáticos por movilidad, vinculable a clienta/visita.

## Nuevos Hooks
- `useTransactions`, `useSupplies`, `useSupplyPurchases`, `useMobilityExpenses`
- `useAccountingSummary` (para el dashboard de contabilidad)
