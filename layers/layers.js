var wms_layers = [];


        var lyr_OSM_0 = new ol.layer.Tile({
            'title': 'OSM',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_kir_schoollocations_4326_1 = new ol.format.GeoJSON();
var features_kir_schoollocations_4326_1 = format_kir_schoollocations_4326_1.readFeatures(json_kir_schoollocations_4326_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kir_schoollocations_4326_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kir_schoollocations_4326_1.addFeatures(features_kir_schoollocations_4326_1);
var lyr_kir_schoollocations_4326_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kir_schoollocations_4326_1, 
                style: style_kir_schoollocations_4326_1,
                popuplayertitle: 'kir_schoollocations_4326',
                interactive: true,
                title: '<img src="styles/legend/kir_schoollocations_4326_1.png" /> kir_schoollocations_4326'
            });
var format_Assets_Master_QGIS_2 = new ol.format.GeoJSON();
var features_Assets_Master_QGIS_2 = format_Assets_Master_QGIS_2.readFeatures(json_Assets_Master_QGIS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Assets_Master_QGIS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Assets_Master_QGIS_2.addFeatures(features_Assets_Master_QGIS_2);
var lyr_Assets_Master_QGIS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Assets_Master_QGIS_2, 
                style: style_Assets_Master_QGIS_2,
                popuplayertitle: 'Assets_Master_QGIS',
                interactive: true,
    title: 'Assets_Master_QGIS<br />\
    <img src="styles/legend/Assets_Master_QGIS_2_0.png" /> 0 - 72800<br />\
    <img src="styles/legend/Assets_Master_QGIS_2_1.png" /> 72800 - 140000<br />\
    <img src="styles/legend/Assets_Master_QGIS_2_2.png" /> 140000 - 210000<br />\
    <img src="styles/legend/Assets_Master_QGIS_2_3.png" /> 210000 - 471978<br />\
    <img src="styles/legend/Assets_Master_QGIS_2_4.png" /> 471978 - 2835700<br />' });

lyr_OSM_0.setVisible(true);lyr_kir_schoollocations_4326_1.setVisible(true);lyr_Assets_Master_QGIS_2.setVisible(true);
var layersList = [lyr_OSM_0,lyr_kir_schoollocations_4326_1,lyr_Assets_Master_QGIS_2];
lyr_kir_schoollocations_4326_1.set('fieldAliases', {});
lyr_Assets_Master_QGIS_2.set('fieldAliases', {'kemis_id': 'kemis_id', 'entity_name': 'entity_name', 'latitude': 'latitude', 'longitude': 'longitude', 'gps_status': 'gps_status', 'island': 'island', 'level': 'level', 'Location Type': 'Location Type', 'Unnamed: 8': 'Unnamed: 8', 'total_asset_value': 'total_asset_value', 'assets_count': 'assets_count', 'remarks': 'remarks', });
lyr_kir_schoollocations_4326_1.set('fieldImages', {});
lyr_Assets_Master_QGIS_2.set('fieldImages', {'kemis_id': 'TextEdit', 'entity_name': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'gps_status': 'TextEdit', 'island': 'TextEdit', 'level': 'TextEdit', 'Location Type': 'TextEdit', 'Unnamed: 8': 'TextEdit', 'total_asset_value': 'TextEdit', 'assets_count': 'TextEdit', 'remarks': 'TextEdit', });
lyr_kir_schoollocations_4326_1.set('fieldLabels', {});
lyr_Assets_Master_QGIS_2.set('fieldLabels', {'kemis_id': 'no label', 'entity_name': 'inline label - always visible', 'latitude': 'no label', 'longitude': 'no label', 'gps_status': 'no label', 'island': 'no label', 'level': 'no label', 'Location Type': 'no label', 'Unnamed: 8': 'no label', 'total_asset_value': 'no label', 'assets_count': 'no label', 'remarks': 'no label', });
lyr_Assets_Master_QGIS_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});