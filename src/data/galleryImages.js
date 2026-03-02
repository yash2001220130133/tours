// Gallery images organized by category
export const galleryImages = {
  'Banff': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/banff-gondola-alberta_sj04lu.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/banff-alberta-canadian-rockies_vz9x5a.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/morants-curve-wild-northern-journey_bvfjig.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/morants-curve-train-view_qnzs2p.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585402/johnston-canyon-banff_ilyqij.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585401/fairmont-banff-springs-hotel_rktauk.heic',
  ],
  'Green lights Banff': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585403/northern-lights-reflection-lake_nu3nym.jpg',
  ],
  'Icefield parkway': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/columbia-icefield-skywalk_exu8hc.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/columbia-icefield-skywalk-wild-northern-journey_tov8gz.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585401/frozen-bubbles-abraham-lake_r07kc7.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/abraham-lake-winter-tour-wild-northern-journey_kcmqjd.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/abraham-lake-winter-tour_qdeuuc.jpg',
  ],
  'Jasper': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/maligne-lake-spirit-island-view_yupebx.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585402/mountain-goat-jasper_gvpu5o.jpg',
  ],
  'Kootney': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585397/marble-canyon-kootenay_haqfwf.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/radium-hot-springs-wild-northern-journey_hpiall.jpg',
  ],
  'Lakes': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585403/lake-minnewanka-wild-northern-journey_chrs8v.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/emerald-lake-turquoise-water_qbgdvi.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/moraine-lake-wild-northern-journey_pjzzsy.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585398/moraine-lake-photography-tour_gmpibm.jpg',
  ],
  'Waterton': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585403/prince-of-wales-hotel-wild-northern-journey_o3oivc.heic',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585398/cameron-lake-winter-alberta_kfhagl.heic',
  ],
  'Wild life ': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585404/rocky-mountains-wildlife-experience_kdwums.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585401/elk-in-banff-national-park_janamr.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585399/moose-sighting-alberta_e0cqsc.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585398/bighorn-sheep-rocky-mountains_nrtedq.jpg',
  ],
  'Yoho': [
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585400/emerald-lake-turquoise-water_qbgdvi.jpg',
    'https://res.cloudinary.com/df6zfllcw/image/upload/v1771585402/natural-bridge-yoho-national-park_jilvp6.jpg',
  ],
};

// Category mapping
export const categoryMapping = {
  'Banff': { id: 'banff', name: 'Banff' },
  'Green lights Banff': { id: 'greenlights', name: 'Green Lights Banff' },
  'Icefield parkway': { id: 'icefield', name: 'Icefields Parkway' },
  'Jasper': { id: 'jasper', name: 'Jasper' },
  'Kootney': { id: 'kootney', name: 'Kootenay' },
  'Lakes': { id: 'lakes', name: 'Lakes' },
  'Waterton': { id: 'waterton', name: 'Waterton' },
  'Wild life ': { id: 'wildlife', name: 'Wildlife' },
  'Yoho': { id: 'yoho', name: 'Yoho' },
};

// Generate all images with metadata
export const getAllImages = () => {
  const allImages = [];

  Object.keys(galleryImages).forEach(folder => {
    const category = categoryMapping[folder];
    galleryImages[folder].forEach(imagePath => {
      allImages.push({
        src: imagePath,
        category: category.id,
        folder: category.name,
        alt: `${category.name} - ${imagePath.split('/').pop().replace(/\.[^/.]+$/, '').replace(/-/g, ' ')}`
      });
    });
  });

  return allImages;
};

// Get images by category
export const getImagesByCategory = (categoryId) => {
  if (categoryId === 'all') {
    return getAllImages();
  }

  const allImages = getAllImages();
  return allImages.filter(img => img.category === categoryId);
};
