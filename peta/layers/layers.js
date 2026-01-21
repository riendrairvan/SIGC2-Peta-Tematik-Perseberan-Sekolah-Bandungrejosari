var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_AreaKelurahanBandungrejosari_1 = new ol.format.GeoJSON();
var features_AreaKelurahanBandungrejosari_1 = format_AreaKelurahanBandungrejosari_1.readFeatures(json_AreaKelurahanBandungrejosari_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaKelurahanBandungrejosari_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaKelurahanBandungrejosari_1.addFeatures(features_AreaKelurahanBandungrejosari_1);
var lyr_AreaKelurahanBandungrejosari_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaKelurahanBandungrejosari_1, 
                style: style_AreaKelurahanBandungrejosari_1,
                popuplayertitle: 'Area Kelurahan Bandungrejosari',
                interactive: true,
                title: '<img src="styles/legend/AreaKelurahanBandungrejosari_1.png" /> Area Kelurahan Bandungrejosari'
            });
var format_BuildAI_2 = new ol.format.GeoJSON();
var features_BuildAI_2 = format_BuildAI_2.readFeatures(json_BuildAI_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BuildAI_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BuildAI_2.addFeatures(features_BuildAI_2);
var lyr_BuildAI_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BuildAI_2, 
                style: style_BuildAI_2,
                popuplayertitle: 'Build AI',
                interactive: true,
                title: '<img src="styles/legend/BuildAI_2.png" /> Build AI'
            });
var format_AreaPemukiman_3 = new ol.format.GeoJSON();
var features_AreaPemukiman_3 = format_AreaPemukiman_3.readFeatures(json_AreaPemukiman_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaPemukiman_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaPemukiman_3.addFeatures(features_AreaPemukiman_3);
var lyr_AreaPemukiman_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaPemukiman_3, 
                style: style_AreaPemukiman_3,
                popuplayertitle: 'Area Pemukiman',
                interactive: true,
                title: '<img src="styles/legend/AreaPemukiman_3.png" /> Area Pemukiman'
            });
var format_AreaFasilitasUmum_4 = new ol.format.GeoJSON();
var features_AreaFasilitasUmum_4 = format_AreaFasilitasUmum_4.readFeatures(json_AreaFasilitasUmum_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaFasilitasUmum_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaFasilitasUmum_4.addFeatures(features_AreaFasilitasUmum_4);
var lyr_AreaFasilitasUmum_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaFasilitasUmum_4, 
                style: style_AreaFasilitasUmum_4,
                popuplayertitle: 'Area Fasilitas Umum',
                interactive: true,
                title: '<img src="styles/legend/AreaFasilitasUmum_4.png" /> Area Fasilitas Umum'
            });
var format_AreaLahanTerbukaHijau_5 = new ol.format.GeoJSON();
var features_AreaLahanTerbukaHijau_5 = format_AreaLahanTerbukaHijau_5.readFeatures(json_AreaLahanTerbukaHijau_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaLahanTerbukaHijau_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaLahanTerbukaHijau_5.addFeatures(features_AreaLahanTerbukaHijau_5);
var lyr_AreaLahanTerbukaHijau_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaLahanTerbukaHijau_5, 
                style: style_AreaLahanTerbukaHijau_5,
                popuplayertitle: 'Area Lahan Terbuka Hijau',
                interactive: true,
                title: '<img src="styles/legend/AreaLahanTerbukaHijau_5.png" /> Area Lahan Terbuka Hijau'
            });
var format_JalanPerumahan_6 = new ol.format.GeoJSON();
var features_JalanPerumahan_6 = format_JalanPerumahan_6.readFeatures(json_JalanPerumahan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanPerumahan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanPerumahan_6.addFeatures(features_JalanPerumahan_6);
var lyr_JalanPerumahan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanPerumahan_6, 
                style: style_JalanPerumahan_6,
                popuplayertitle: 'Jalan Perumahan',
                interactive: true,
                title: '<img src="styles/legend/JalanPerumahan_6.png" /> Jalan Perumahan'
            });
var format_JalanGang_7 = new ol.format.GeoJSON();
var features_JalanGang_7 = format_JalanGang_7.readFeatures(json_JalanGang_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanGang_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanGang_7.addFeatures(features_JalanGang_7);
var lyr_JalanGang_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanGang_7, 
                style: style_JalanGang_7,
                popuplayertitle: 'Jalan Gang',
                interactive: true,
                title: '<img src="styles/legend/JalanGang_7.png" /> Jalan Gang'
            });
var format_JalanDesa_8 = new ol.format.GeoJSON();
var features_JalanDesa_8 = format_JalanDesa_8.readFeatures(json_JalanDesa_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesa_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesa_8.addFeatures(features_JalanDesa_8);
var lyr_JalanDesa_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesa_8, 
                style: style_JalanDesa_8,
                popuplayertitle: 'Jalan Desa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesa_8.png" /> Jalan Desa'
            });
var format_JalanRaya_9 = new ol.format.GeoJSON();
var features_JalanRaya_9 = format_JalanRaya_9.readFeatures(json_JalanRaya_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRaya_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRaya_9.addFeatures(features_JalanRaya_9);
var lyr_JalanRaya_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRaya_9, 
                style: style_JalanRaya_9,
                popuplayertitle: 'Jalan Raya',
                interactive: true,
                title: '<img src="styles/legend/JalanRaya_9.png" /> Jalan Raya'
            });
var format_JalanProvinsi_10 = new ol.format.GeoJSON();
var features_JalanProvinsi_10 = format_JalanProvinsi_10.readFeatures(json_JalanProvinsi_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanProvinsi_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanProvinsi_10.addFeatures(features_JalanProvinsi_10);
var lyr_JalanProvinsi_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanProvinsi_10, 
                style: style_JalanProvinsi_10,
                popuplayertitle: 'Jalan Provinsi',
                interactive: true,
                title: '<img src="styles/legend/JalanProvinsi_10.png" /> Jalan Provinsi'
            });
var format_LokasiPendidikan_11 = new ol.format.GeoJSON();
var features_LokasiPendidikan_11 = format_LokasiPendidikan_11.readFeatures(json_LokasiPendidikan_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiPendidikan_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiPendidikan_11.addFeatures(features_LokasiPendidikan_11);
var lyr_LokasiPendidikan_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiPendidikan_11, 
                style: style_LokasiPendidikan_11,
                popuplayertitle: 'Lokasi Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/LokasiPendidikan_11.png" /> Lokasi Pendidikan'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_AreaKelurahanBandungrejosari_1.setVisible(true);lyr_BuildAI_2.setVisible(true);lyr_AreaPemukiman_3.setVisible(true);lyr_AreaFasilitasUmum_4.setVisible(true);lyr_AreaLahanTerbukaHijau_5.setVisible(true);lyr_JalanPerumahan_6.setVisible(true);lyr_JalanGang_7.setVisible(true);lyr_JalanDesa_8.setVisible(true);lyr_JalanRaya_9.setVisible(true);lyr_JalanProvinsi_10.setVisible(true);lyr_LokasiPendidikan_11.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_AreaKelurahanBandungrejosari_1,lyr_BuildAI_2,lyr_AreaPemukiman_3,lyr_AreaFasilitasUmum_4,lyr_AreaLahanTerbukaHijau_5,lyr_JalanPerumahan_6,lyr_JalanGang_7,lyr_JalanDesa_8,lyr_JalanRaya_9,lyr_JalanProvinsi_10,lyr_LokasiPendidikan_11];
lyr_AreaKelurahanBandungrejosari_1.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'penduduk': 'penduduk', 'kode pos': 'kode pos', 'luasM2': 'luasM2', 'luasHektar': 'luasHektar', });
lyr_BuildAI_2.set('fieldAliases', {'FID': 'FID', });
lyr_AreaPemukiman_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kode pos': 'kode pos', 'luasM2': 'luasM2', 'luasHektar': 'luasHektar', });
lyr_AreaFasilitasUmum_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kode pos': 'kode pos', 'luasM2': 'luasM2', 'luasHektar': 'luasHektar', });
lyr_AreaLahanTerbukaHijau_5.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kode pos': 'kode pos', 'luasM2': 'luasM2', 'luasHektar': 'luasHektar', });
lyr_JalanPerumahan_6.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjangM': 'panjangM', 'panjangKM': 'panjangKM', });
lyr_JalanGang_7.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjangM': 'panjangM', 'panjangKM': 'panjangKM', });
lyr_JalanDesa_8.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjangM': 'panjangM', 'panjangKM': 'panjangKM', });
lyr_JalanRaya_9.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjangM': 'panjangM', 'panjangKM': 'panjangKM', });
lyr_JalanProvinsi_10.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'panjangM': 'panjangM', 'panjangKM': 'panjangKM', });
lyr_LokasiPendidikan_11.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', 'telephon': 'telephon', 'npsn': 'npsn', });
lyr_AreaKelurahanBandungrejosari_1.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'penduduk': 'TextEdit', 'kode pos': 'TextEdit', 'luasM2': 'TextEdit', 'luasHektar': 'Hidden', });
lyr_BuildAI_2.set('fieldImages', {'FID': 'Hidden', });
lyr_AreaPemukiman_3.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'kode pos': 'TextEdit', 'luasM2': 'Hidden', 'luasHektar': 'Hidden', });
lyr_AreaFasilitasUmum_4.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'kode pos': 'TextEdit', 'luasM2': 'Hidden', 'luasHektar': 'Hidden', });
lyr_AreaLahanTerbukaHijau_5.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'kode pos': 'TextEdit', 'luasM2': 'TextEdit', 'luasHektar': 'Hidden', });
lyr_JalanPerumahan_6.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjangM': 'Hidden', 'panjangKM': 'Hidden', });
lyr_JalanGang_7.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjangM': 'Hidden', 'panjangKM': 'Hidden', });
lyr_JalanDesa_8.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjangM': 'Hidden', 'panjangKM': 'Hidden', });
lyr_JalanRaya_9.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjangM': 'Hidden', 'panjangKM': 'Hidden', });
lyr_JalanProvinsi_10.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'panjangM': 'Hidden', 'panjangKM': 'Hidden', });
lyr_LokasiPendidikan_11.set('fieldImages', {'id': 'Hidden', 'nama': 'TextEdit', 'alamat': 'TextEdit', 'telephon': 'TextEdit', 'npsn': 'TextEdit', });
lyr_AreaKelurahanBandungrejosari_1.set('fieldLabels', {'nama': 'header label - visible with data', 'penduduk': 'header label - visible with data', 'kode pos': 'header label - visible with data', 'luasM2': 'header label - visible with data', });
lyr_BuildAI_2.set('fieldLabels', {});
lyr_AreaPemukiman_3.set('fieldLabels', {'nama': 'header label - visible with data', 'kode pos': 'header label - visible with data', });
lyr_AreaFasilitasUmum_4.set('fieldLabels', {'nama': 'header label - visible with data', 'kode pos': 'header label - visible with data', });
lyr_AreaLahanTerbukaHijau_5.set('fieldLabels', {'nama': 'header label - visible with data', 'kode pos': 'header label - visible with data', 'luasM2': 'header label - visible with data', });
lyr_JalanPerumahan_6.set('fieldLabels', {'nama': 'no label', });
lyr_JalanGang_7.set('fieldLabels', {'nama': 'no label', });
lyr_JalanDesa_8.set('fieldLabels', {'nama': 'no label', });
lyr_JalanRaya_9.set('fieldLabels', {'nama': 'no label', });
lyr_JalanProvinsi_10.set('fieldLabels', {'nama': 'no label', });
lyr_LokasiPendidikan_11.set('fieldLabels', {'nama': 'header label - visible with data', 'alamat': 'header label - visible with data', 'telephon': 'header label - visible with data', 'npsn': 'header label - visible with data', });
lyr_LokasiPendidikan_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});