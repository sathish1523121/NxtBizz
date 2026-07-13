import mongoose from 'mongoose';

export const tenantAndAuditPlugin = (schema, options) => {
  // Tenancy (exclude Company and SystemSettings models)
  if (!options || options.excludeTenancy !== true) {
    schema.add({
      companyId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Company', 
        required: true, 
        index: true 
      }
    });
  }

  // Common tracking and audit fields
  schema.add({
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    softDelete: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date },
    version: { type: Number, default: 1 },
    status: { type: String, default: 'active', index: true }
  });

  // Query filter middleware to exclude soft-deleted records by default
  schema.pre(/^find/, function(next) {
    if (this.getQuery() && this.getQuery().includeDeleted !== true) {
      this.where({ softDelete: { $ne: true } });
    } else if (this.getQuery()) {
      // Remove includeDeleted key to avoid sending it to MongoDB
      const query = this.getQuery();
      delete query.includeDeleted;
      this.setQuery(query);
    }
    next();
  });
};
