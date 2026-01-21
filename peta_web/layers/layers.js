var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_kelurahantunjungsekar_1 = new ol.format.GeoJSON();
var features_kelurahantunjungsekar_1 = format_kelurahantunjungsekar_1.readFeatures(json_kelurahantunjungsekar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kelurahantunjungsekar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kelurahantunjungsekar_1.addFeatures(features_kelurahantunjungsekar_1);
var lyr_kelurahantunjungsekar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kelurahantunjungsekar_1, 
                style: style_kelurahantunjungsekar_1,
                popuplayertitle: 'kelurahan tunjungsekar',
                interactive: true,
                title: '<img src="styles/legend/kelurahantunjungsekar_1.png" /> kelurahan tunjungsekar'
            });
var format_JalanDesa_2 = new ol.format.GeoJSON();
var features_JalanDesa_2 = format_JalanDesa_2.readFeatures(json_JalanDesa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesa_2.addFeatures(features_JalanDesa_2);
var lyr_JalanDesa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesa_2, 
                style: style_JalanDesa_2,
                popuplayertitle: 'JalanDesa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesa_2.png" /> JalanDesa'
            });
var format_JalanRaya_3 = new ol.format.GeoJSON();
var features_JalanRaya_3 = format_JalanRaya_3.readFeatures(json_JalanRaya_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRaya_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRaya_3.addFeatures(features_JalanRaya_3);
var lyr_JalanRaya_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRaya_3, 
                style: style_JalanRaya_3,
                popuplayertitle: 'JalanRaya',
                interactive: true,
                title: '<img src="styles/legend/JalanRaya_3.png" /> JalanRaya'
            });
var format_JalanPerumahan_4 = new ol.format.GeoJSON();
var features_JalanPerumahan_4 = format_JalanPerumahan_4.readFeatures(json_JalanPerumahan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanPerumahan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanPerumahan_4.addFeatures(features_JalanPerumahan_4);
var lyr_JalanPerumahan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanPerumahan_4, 
                style: style_JalanPerumahan_4,
                popuplayertitle: 'JalanPerumahan',
                interactive: true,
                title: '<img src="styles/legend/JalanPerumahan_4.png" /> JalanPerumahan'
            });
var format_JalanGang_5 = new ol.format.GeoJSON();
var features_JalanGang_5 = format_JalanGang_5.readFeatures(json_JalanGang_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanGang_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanGang_5.addFeatures(features_JalanGang_5);
var lyr_JalanGang_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanGang_5, 
                style: style_JalanGang_5,
                popuplayertitle: 'JalanGang',
                interactive: true,
                title: '<img src="styles/legend/JalanGang_5.png" /> JalanGang'
            });
var format_lokasi_TK_PAUD_6 = new ol.format.GeoJSON();
var features_lokasi_TK_PAUD_6 = format_lokasi_TK_PAUD_6.readFeatures(json_lokasi_TK_PAUD_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lokasi_TK_PAUD_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lokasi_TK_PAUD_6.addFeatures(features_lokasi_TK_PAUD_6);
var lyr_lokasi_TK_PAUD_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lokasi_TK_PAUD_6, 
                style: style_lokasi_TK_PAUD_6,
                popuplayertitle: 'lokasi_TK_PAUD',
                interactive: true,
                title: '<img src="styles/legend/lokasi_TK_PAUD_6.png" /> lokasi_TK_PAUD'
            });
var format_pemukiman_7 = new ol.format.GeoJSON();
var features_pemukiman_7 = format_pemukiman_7.readFeatures(json_pemukiman_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pemukiman_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pemukiman_7.addFeatures(features_pemukiman_7);
var lyr_pemukiman_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pemukiman_7, 
                style: style_pemukiman_7,
                popuplayertitle: 'pemukiman',
                interactive: true,
                title: '<img src="styles/legend/pemukiman_7.png" /> pemukiman'
            });
var format_fasilitasumum_8 = new ol.format.GeoJSON();
var features_fasilitasumum_8 = format_fasilitasumum_8.readFeatures(json_fasilitasumum_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_fasilitasumum_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_fasilitasumum_8.addFeatures(features_fasilitasumum_8);
var lyr_fasilitasumum_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_fasilitasumum_8, 
                style: style_fasilitasumum_8,
                popuplayertitle: 'fasilitas umum',
                interactive: true,
                title: '<img src="styles/legend/fasilitasumum_8.png" /> fasilitas umum'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_kelurahantunjungsekar_1.setVisible(true);lyr_JalanDesa_2.setVisible(true);lyr_JalanRaya_3.setVisible(true);lyr_JalanPerumahan_4.setVisible(true);lyr_JalanGang_5.setVisible(true);lyr_lokasi_TK_PAUD_6.setVisible(true);lyr_pemukiman_7.setVisible(true);lyr_fasilitasumum_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_kelurahantunjungsekar_1,lyr_JalanDesa_2,lyr_JalanRaya_3,lyr_JalanPerumahan_4,lyr_JalanGang_5,lyr_lokasi_TK_PAUD_6,lyr_pemukiman_7,lyr_fasilitasumum_8];
lyr_kelurahantunjungsekar_1.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'luas_meter': 'luas_meter', 'luas_km': 'luas_km', });
lyr_JalanDesa_2.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjang': 'panjang', });
lyr_JalanRaya_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjang': 'panjang', });
lyr_JalanPerumahan_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjang': 'panjang', });
lyr_JalanGang_5.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjang': 'panjang', });
lyr_lokasi_TK_PAUD_6.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', 'telepon': 'telepon', });
lyr_pemukiman_7.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'LuasMeter': 'LuasMeter', 'LuasHektar': 'LuasHektar', });
lyr_fasilitasumum_8.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'LuasMeter': 'LuasMeter', 'LuasHektar': 'LuasHektar', });
lyr_kelurahantunjungsekar_1.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'luas_meter': 'TextEdit', 'luas_km': 'TextEdit', });
lyr_JalanDesa_2.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjang': 'TextEdit', });
lyr_JalanRaya_3.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjang': 'TextEdit', });
lyr_JalanPerumahan_4.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjang': 'TextEdit', });
lyr_JalanGang_5.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjang': 'TextEdit', });
lyr_lokasi_TK_PAUD_6.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', 'telepon': 'TextEdit', });
lyr_pemukiman_7.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'LuasMeter': 'TextEdit', 'LuasHektar': 'TextEdit', });
lyr_fasilitasumum_8.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'LuasMeter': 'TextEdit', 'LuasHektar': 'TextEdit', });
lyr_kelurahantunjungsekar_1.set('fieldLabels', {'nama': 'no label', 'luas_meter': 'no label', 'luas_km': 'no label', });
lyr_JalanDesa_2.set('fieldLabels', {'nama': 'no label', 'panjang': 'no label', });
lyr_JalanRaya_3.set('fieldLabels', {'nama': 'no label', 'panjang': 'no label', });
lyr_JalanPerumahan_4.set('fieldLabels', {'nama': 'no label', 'panjang': 'no label', });
lyr_JalanGang_5.set('fieldLabels', {'nama': 'no label', 'panjang': 'no label', });
lyr_lokasi_TK_PAUD_6.set('fieldLabels', {'id': 'header label - always visible', 'nama': 'no label', 'alamat': 'no label', 'telepon': 'no label', });
lyr_pemukiman_7.set('fieldLabels', {'id': 'hidden field', 'nama': 'no label', 'LuasMeter': 'no label', 'LuasHektar': 'no label', });
lyr_fasilitasumum_8.set('fieldLabels', {'id': 'hidden field', 'nama': 'no label', 'LuasMeter': 'no label', 'LuasHektar': 'no label', });
lyr_fasilitasumum_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});