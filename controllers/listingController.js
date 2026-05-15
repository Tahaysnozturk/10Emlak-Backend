const Listing = require('../models/Listing');
const fs = require('fs');
const path = require('path');

const getAllListings = async (req, res) => {
  try {
    const { kategori, sehir, aktif = true } = req.query;

    let filter = { aktif, onaylı: true };

    if (kategori) {
      filter.kategori = kategori;
    }

    if (sehir) {
      filter.sehir = new RegExp(sehir, 'i');
    }

    const listings = await Listing.find(filter)
      .populate('user_id', 'ad soyad telefon adres')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'İlanlar yüklenirken hata oluştu: ' + error.message
    });
  }
};

const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate(
      'user_id',
      'ad soyad telefon adres ofis_adi email'
    );

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'İlan bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'İlan detayları yüklenirken hata oluştu: ' + error.message
    });
  }
};

const createListing = async (req, res) => {
  try {
    const {
      baslik,
      aciklama,
      fiyat,
      metrekare,
      oda_sayisi,
      tuvalet_sayisi,
      kategori,
      sehir
    } = req.body;

    // Validation
    if (!baslik || !aciklama || !fiyat || !metrekare || !kategori || !sehir) {
      return res.status(400).json({
        success: false,
        message: 'Lütfen tüm gerekli alanları doldurun'
      });
    }

    const listing = new Listing({
      baslik,
      aciklama,
      fiyat,
      metrekare,
      oda_sayisi,
      tuvalet_sayisi,
      kategori,
      sehir,
      user_id: req.user.id
    });

    await listing.save();

    res.status(201).json({
      success: true,
      message: 'İlan başarıyla oluşturuldu',
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'İlan oluşturulurken hata oluştu: ' + error.message
    });
  }
};

const updateListing = async (req, res) => {
  try {
    let listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'İlan bulunamadı'
      });
    }

    // Check ownership
    if (listing.user_id.toString() !== req.user.id && req.user.rol !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bu işlemi yapma yetkiniz yok'
      });
    }

    const updateData = req.body;
    listing = await Listing.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'İlan başarıyla güncellendi',
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'İlan güncellenirken hata oluştu: ' + error.message
    });
  }
};

const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'İlan bulunamadı'
      });
    }

    // Check ownership
    if (listing.user_id.toString() !== req.user.id && req.user.rol !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bu işlemi yapma yetkiniz yok'
      });
    }

    // Delete associated images
    if (listing.resimler && listing.resimler.length > 0) {
      listing.resimler.forEach((image) => {
        const imagePath = path.join(__dirname, '../uploads', image);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      });
    }

    await Listing.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'İlan başarıyla silindi'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'İlan silinirken hata oluştu: ' + error.message
    });
  }
};

const uploadImages = async (req, res) => {
  try {
    const { listingId } = req.params;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Lütfen en az bir resim seçin'
      });
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'İlan bulunamadı'
      });
    }

    // Check ownership
    if (listing.user_id.toString() !== req.user.id && req.user.rol !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bu işlemi yapma yetkiniz yok'
      });
    }

    const imageNames = req.files.map((file) => file.filename);
    listing.resimler.push(...imageNames);
    await listing.save();

    res.status(200).json({
      success: true,
      message: 'Resimler başarıyla yüklendi',
      images: imageNames,
      listing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Resimler yüklenirken hata oluştu: ' + error.message
    });
  }
};

module.exports = {
  getAllListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  uploadImages
};
