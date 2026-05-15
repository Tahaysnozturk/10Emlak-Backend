const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema(
  {
    baslik: {
      type: String,
      required: [true, 'Lütfen başlık girin'],
      maxlength: [100, 'Başlık 100 karakterden uzun olamaz']
    },
    aciklama: {
      type: String,
      required: [true, 'Lütfen açıklama girin']
    },
    fiyat: {
      type: Number,
      required: [true, 'Lütfen fiyat girin']
    },
    metrekare: {
      type: Number,
      required: [true, 'Lütfen metrekare girin']
    },
    oda_sayisi: {
      type: Number,
      default: 0
    },
    tuvalet_sayisi: {
      type: Number,
      default: 0
    },
    kategori: {
      type: String,
      enum: ['satilik', 'kiralik'],
      required: [true, 'Lütfen kategori seçin']
    },
    sehir: {
      type: String,
      required: [true, 'Lütfen şehir girin']
    },
    resimler: [
      {
        type: String
      }
    ],
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'İlan sahibi gereklidir']
    },
    aktif: {
      type: Boolean,
      default: true
    },
    onaylı: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Indexes for faster queries
listingSchema.index({ user_id: 1 });
listingSchema.index({ kategori: 1 });
listingSchema.index({ sehir: 1 });
listingSchema.index({ aktif: 1, onaylı: 1 });

module.exports = mongoose.model('Listing', listingSchema);
