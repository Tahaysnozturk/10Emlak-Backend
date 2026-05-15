const User = require('../models/User');
const Listing = require('../models/Listing');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users: users.map((user) => user.toJSON())
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Kullanıcılar yüklenirken hata oluştu: ' + error.message
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Kullanıcı bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Kullanıcı bilgileri yüklenirken hata oluştu: ' + error.message
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.user;
    const { ad, soyad, telefon, adres, şehir, ofis_adi } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { ad, soyad, telefon, adres, şehir, ofis_adi },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Kullanıcı bulunamadı'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profil başarıyla güncellendi',
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Profil güncellenirken hata oluştu: ' + error.message
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Kullanıcı bulunamadı'
      });
    }

    // Delete user's listings
    await Listing.deleteMany({ user_id: userId });

    // Delete user
    await User.findByIdAndDelete(userId);

    res.status(200).json({
      success: true,
      message: 'Kullanıcı ve ilgili veriler başarıyla silindi'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Kullanıcı silinirken hata oluştu: ' + error.message
    });
  }
};

const getUserListings = async (req, res) => {
  try {
    const { userId } = req.params;

    const listings = await Listing.find({ user_id: userId }).sort({
      createdAt: -1
    });

    if (listings.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        message: 'Bu kullanıcının ilişkili ilani yok',
        listings: []
      });
    }

    res.status(200).json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Kullanıcı ilanları yüklenirken hata oluştu: ' + error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserListings
};
