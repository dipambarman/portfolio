
const schemas = [
  {
    name: 'User',
    fields: [
      { name: 'id', type: 'String @id' },
      { name: 'role', type: 'RoleEnum' },
      { name: 'walletBalance', type: 'Decimal' },
      { name: 'orders', type: 'Order[]' },
      { name: 'createdAt', type: 'DateTime' }
    ]
  },
  {
    name: 'Order',
    fields: [
      { name: 'id', type: 'String @id' },
      { name: 'status', type: 'OrderStatus' },
      { name: 'totalAmount', type: 'Decimal' },
      { name: 'items', type: 'OrderItem[]' },
      { name: 'vendorId', type: 'String' },
      { name: 'createdAt', type: 'DateTime' }
    ]
  },
  {
    name: 'MenuItem',
    fields: [
      { name: 'id', type: 'String @id' },
      { name: 'isAvailable', type: 'Boolean' },
      { name: 'price', type: 'Decimal' },
      { name: 'vendorId', type: 'String' },
      { name: 'updatedAt', type: 'DateTime' }
    ]
  }
];

export function DatabaseSchema() {
  return (
    <div className="flex flex-col gap-8 py-16">
      <div className="flex flex-col gap-2">
        <span className="type-system text-text-tertiary uppercase tracking-widest">Data Model</span>
        <h2 className="type-title text-text-primary">Core schema — Prisma + PostgreSQL</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {schemas.map((schema) => (
          <div key={schema.name} className="glass-focused rounded-xl overflow-hidden reality-bend group hover:border-energy-cyan transition-colors duration-300">
            <div className="bg-surface-elevated/50 px-4 py-2 border-b border-surface-border flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-energy-cyan" />
              <span className="type-system text-text-primary">model {schema.name}</span>
            </div>
            <div className="p-4 flex flex-col gap-2 reality-bend-content">
              {schema.fields.map((field) => (
                <div key={field.name} className="flex justify-between items-center border-b border-surface-border/50 pb-1 last:border-0 last:pb-0">
                  <span className="type-system text-text-secondary">{field.name}</span>
                  <span className="type-system text-energy-violet">{field.type}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
