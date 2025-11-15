var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Waterpondslakes_1 = new ol.format.GeoJSON();
var features_Waterpondslakes_1 = format_Waterpondslakes_1.readFeatures(json_Waterpondslakes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Waterpondslakes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterpondslakes_1.addFeatures(features_Waterpondslakes_1);
var lyr_Waterpondslakes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterpondslakes_1, 
                style: style_Waterpondslakes_1,
                popuplayertitle: 'Water - ponds, lakes',
                interactive: false,
                title: '<img src="styles/legend/Waterpondslakes_1.png" /> Water - ponds, lakes'
            });
var format_Watercreeksgullieslinear_2 = new ol.format.GeoJSON();
var features_Watercreeksgullieslinear_2 = format_Watercreeksgullieslinear_2.readFeatures(json_Watercreeksgullieslinear_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Watercreeksgullieslinear_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Watercreeksgullieslinear_2.addFeatures(features_Watercreeksgullieslinear_2);
var lyr_Watercreeksgullieslinear_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Watercreeksgullieslinear_2, 
                style: style_Watercreeksgullieslinear_2,
                popuplayertitle: 'Water - creeks, gullies - linear',
                interactive: false,
                title: '<img src="styles/legend/Watercreeksgullieslinear_2.png" /> Water - creeks, gullies - linear'
            });
var format_Buildings_3 = new ol.format.GeoJSON();
var features_Buildings_3 = format_Buildings_3.readFeatures(json_Buildings_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buildings_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buildings_3.addFeatures(features_Buildings_3);
var lyr_Buildings_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buildings_3, 
                style: style_Buildings_3,
                popuplayertitle: 'Buildings',
                interactive: true,
                title: '<img src="styles/legend/Buildings_3.png" /> Buildings'
            });
var format_CartPathgravel_4 = new ol.format.GeoJSON();
var features_CartPathgravel_4 = format_CartPathgravel_4.readFeatures(json_CartPathgravel_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CartPathgravel_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CartPathgravel_4.addFeatures(features_CartPathgravel_4);
var lyr_CartPathgravel_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CartPathgravel_4, 
                style: style_CartPathgravel_4,
                popuplayertitle: 'Cart Path - gravel',
                interactive: false,
                title: '<img src="styles/legend/CartPathgravel_4.png" /> Cart Path - gravel'
            });
var format_CartPathpaved_5 = new ol.format.GeoJSON();
var features_CartPathpaved_5 = format_CartPathpaved_5.readFeatures(json_CartPathpaved_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CartPathpaved_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CartPathpaved_5.addFeatures(features_CartPathpaved_5);
var lyr_CartPathpaved_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CartPathpaved_5, 
                style: style_CartPathpaved_5,
                popuplayertitle: 'Cart Path - paved',
                interactive: false,
                title: '<img src="styles/legend/CartPathpaved_5.png" /> Cart Path - paved'
            });
var format_RoughCut_6 = new ol.format.GeoJSON();
var features_RoughCut_6 = format_RoughCut_6.readFeatures(json_RoughCut_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RoughCut_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RoughCut_6.addFeatures(features_RoughCut_6);
var lyr_RoughCut_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RoughCut_6, 
                style: style_RoughCut_6,
                popuplayertitle: 'Rough Cut',
                interactive: false,
                title: '<img src="styles/legend/RoughCut_6.png" /> Rough Cut'
            });
var format_VentracCut_7 = new ol.format.GeoJSON();
var features_VentracCut_7 = format_VentracCut_7.readFeatures(json_VentracCut_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VentracCut_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VentracCut_7.addFeatures(features_VentracCut_7);
var lyr_VentracCut_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VentracCut_7, 
                style: style_VentracCut_7,
                popuplayertitle: 'Ventrac Cut',
                interactive: false,
                title: '<img src="styles/legend/VentracCut_7.png" /> Ventrac Cut'
            });
var format_Bunkers_8 = new ol.format.GeoJSON();
var features_Bunkers_8 = format_Bunkers_8.readFeatures(json_Bunkers_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bunkers_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bunkers_8.addFeatures(features_Bunkers_8);
var lyr_Bunkers_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bunkers_8, 
                style: style_Bunkers_8,
                popuplayertitle: 'Bunkers',
                interactive: true,
                title: '<img src="styles/legend/Bunkers_8.png" /> Bunkers'
            });
var format_Fairways_9 = new ol.format.GeoJSON();
var features_Fairways_9 = format_Fairways_9.readFeatures(json_Fairways_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fairways_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fairways_9.addFeatures(features_Fairways_9);
var lyr_Fairways_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fairways_9, 
                style: style_Fairways_9,
                popuplayertitle: 'Fairways',
                interactive: true,
                title: '<img src="styles/legend/Fairways_9.png" /> Fairways'
            });
var format_Greens_10 = new ol.format.GeoJSON();
var features_Greens_10 = format_Greens_10.readFeatures(json_Greens_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Greens_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Greens_10.addFeatures(features_Greens_10);
var lyr_Greens_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Greens_10, 
                style: style_Greens_10,
                popuplayertitle: 'Greens',
                interactive: true,
                title: '<img src="styles/legend/Greens_10.png" /> Greens'
            });
var format_Tees_11 = new ol.format.GeoJSON();
var features_Tees_11 = format_Tees_11.readFeatures(json_Tees_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tees_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tees_11.addFeatures(features_Tees_11);
var lyr_Tees_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tees_11, 
                style: style_Tees_11,
                popuplayertitle: 'Tees',
                interactive: true,
                title: '<img src="styles/legend/Tees_11.png" /> Tees'
            });
var format_IrrigationLinesAssumed_12 = new ol.format.GeoJSON();
var features_IrrigationLinesAssumed_12 = format_IrrigationLinesAssumed_12.readFeatures(json_IrrigationLinesAssumed_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IrrigationLinesAssumed_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IrrigationLinesAssumed_12.addFeatures(features_IrrigationLinesAssumed_12);
var lyr_IrrigationLinesAssumed_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IrrigationLinesAssumed_12, 
                style: style_IrrigationLinesAssumed_12,
                popuplayertitle: 'Irrigation Lines (Assumed)',
                interactive: false,
                title: '<img src="styles/legend/IrrigationLinesAssumed_12.png" /> Irrigation Lines (Assumed)'
            });
var format_IrrigationHeads_13 = new ol.format.GeoJSON();
var features_IrrigationHeads_13 = format_IrrigationHeads_13.readFeatures(json_IrrigationHeads_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IrrigationHeads_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IrrigationHeads_13.addFeatures(features_IrrigationHeads_13);
cluster_IrrigationHeads_13 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_IrrigationHeads_13
});
var lyr_IrrigationHeads_13 = new ol.layer.Vector({
                declutter: false,
                source:cluster_IrrigationHeads_13, 
                style: style_IrrigationHeads_13,
                popuplayertitle: 'Irrigation Heads',
                interactive: true,
                title: '<img src="styles/legend/IrrigationHeads_13.png" /> Irrigation Heads'
            });
var format_IrrigationMainLine_14 = new ol.format.GeoJSON();
var features_IrrigationMainLine_14 = format_IrrigationMainLine_14.readFeatures(json_IrrigationMainLine_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IrrigationMainLine_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IrrigationMainLine_14.addFeatures(features_IrrigationMainLine_14);
var lyr_IrrigationMainLine_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IrrigationMainLine_14, 
                style: style_IrrigationMainLine_14,
                popuplayertitle: 'Irrigation Main Line',
                interactive: false,
                title: '<img src="styles/legend/IrrigationMainLine_14.png" /> Irrigation Main Line'
            });
var format_IrrigationValves_15 = new ol.format.GeoJSON();
var features_IrrigationValves_15 = format_IrrigationValves_15.readFeatures(json_IrrigationValves_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IrrigationValves_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IrrigationValves_15.addFeatures(features_IrrigationValves_15);
var lyr_IrrigationValves_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IrrigationValves_15, 
                style: style_IrrigationValves_15,
                popuplayertitle: 'Irrigation Valves',
                interactive: false,
                title: '<img src="styles/legend/IrrigationValves_15.png" /> Irrigation Valves'
            });
var group_IrrigationLayout = new ol.layer.Group({
                                layers: [lyr_IrrigationLinesAssumed_12,lyr_IrrigationHeads_13,lyr_IrrigationMainLine_14,lyr_IrrigationValves_15,],
                                fold: 'open',
                                title: 'Irrigation Layout'});
var group_Coursefeatures = new ol.layer.Group({
                                layers: [lyr_RoughCut_6,lyr_VentracCut_7,lyr_Bunkers_8,lyr_Fairways_9,lyr_Greens_10,lyr_Tees_11,],
                                fold: 'open',
                                title: 'Course features'});
var group_Infrastructure = new ol.layer.Group({
                                layers: [lyr_Buildings_3,lyr_CartPathgravel_4,lyr_CartPathpaved_5,],
                                fold: 'open',
                                title: 'Infrastructure'});
var group_Naturalfeatures = new ol.layer.Group({
                                layers: [lyr_Waterpondslakes_1,lyr_Watercreeksgullieslinear_2,],
                                fold: 'open',
                                title: 'Natural features'});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_Waterpondslakes_1.setVisible(true);lyr_Watercreeksgullieslinear_2.setVisible(true);lyr_Buildings_3.setVisible(true);lyr_CartPathgravel_4.setVisible(true);lyr_CartPathpaved_5.setVisible(true);lyr_RoughCut_6.setVisible(true);lyr_VentracCut_7.setVisible(true);lyr_Bunkers_8.setVisible(true);lyr_Fairways_9.setVisible(true);lyr_Greens_10.setVisible(true);lyr_Tees_11.setVisible(true);lyr_IrrigationLinesAssumed_12.setVisible(true);lyr_IrrigationHeads_13.setVisible(true);lyr_IrrigationMainLine_14.setVisible(true);lyr_IrrigationValves_15.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,group_Naturalfeatures,group_Infrastructure,group_Coursefeatures,group_IrrigationLayout];
lyr_Waterpondslakes_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Area': 'Area', });
lyr_Watercreeksgullieslinear_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Buildings_3.set('fieldAliases', {'id': 'id', 'Building': 'Building', });
lyr_CartPathgravel_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_CartPathpaved_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Length ft': 'Length ft', 'length mi': 'length mi', });
lyr_RoughCut_6.set('fieldAliases', {'id': 'id', 'Hole': 'Hole', 'Area ft2': 'Area ft2', 'Area acres': 'Area acres', 'All holes': 'All holes', 'Feature': 'Feature', });
lyr_VentracCut_7.set('fieldAliases', {'id': 'id', 'Hole': 'Hole', 'Area Ft2': 'Area Ft2', 'Area acres': 'Area acres', 'All holes': 'All holes', 'Feature': 'Feature', });
lyr_Bunkers_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Hole': 'Hole', 'Number': 'Number', 'Area ft2': 'Area ft2', 'Area acres': 'Area acres', 'All holes': 'All holes', 'Feature': 'Feature', });
lyr_Fairways_9.set('fieldAliases', {'id': 'id', 'Hole': 'Hole', 'Area Ft2': 'Area Ft2', 'Area acres': 'Area acres', 'All holes': 'All holes', 'Feature': 'Feature', });
lyr_Greens_10.set('fieldAliases', {'id': 'id', 'Feature': 'Feature', 'Hole': 'Hole', 'Area Ft2': 'Area Ft2', 'Area acres': 'Area acres', 'All holes': 'All holes', });
lyr_Tees_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Hole': 'Hole', 'Color': 'Color', 'Area ft2': 'Area ft2', 'Area acres': 'Area acres', 'All holes': 'All holes', 'Feature': 'Feature', });
lyr_IrrigationLinesAssumed_12.set('fieldAliases', {'id': 'id', 'Feature': 'Feature', 'Hole': 'Hole', 'Zone': 'Zone', 'Length': 'Length', 'Size': 'Size', });
lyr_IrrigationHeads_13.set('fieldAliases', {'name': 'name', 'Feature': 'Feature', 'Hole': 'Hole', 'Area': 'Area', 'Zone': 'Zone', 'Sys Name': 'Sys Name', 'Barcode': 'Barcode', 'Yds Plate': 'Yds Plate', 'Model': 'Model', 'located by': 'located by', });
lyr_IrrigationMainLine_14.set('fieldAliases', {'id': 'id', 'Line Name': 'Line Name', 'Diameter': 'Diameter', 'Length': 'Length', });
lyr_IrrigationValves_15.set('fieldAliases', {'name': 'name', 'Hole': 'Hole', 'located by': 'located by', 'Type': 'Type', 'Area': 'Area', 'Sys Name': 'Sys Name', 'Barcode': 'Barcode', 'Yds Plate': 'Yds Plate', 'Model': 'Model', 'Zone': 'Zone', });
lyr_Waterpondslakes_1.set('fieldImages', {'id': 'Hidden', 'Name': 'Hidden', 'Area': 'Hidden', });
lyr_Watercreeksgullieslinear_2.set('fieldImages', {'id': 'Hidden', 'Name': 'Hidden', });
lyr_Buildings_3.set('fieldImages', {'id': '', 'Building': '', });
lyr_CartPathgravel_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_CartPathpaved_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Length ft': 'TextEdit', 'length mi': 'TextEdit', });
lyr_RoughCut_6.set('fieldImages', {'id': 'TextEdit', 'Hole': 'TextEdit', 'Area ft2': 'TextEdit', 'Area acres': 'TextEdit', 'All holes': 'TextEdit', 'Feature': 'TextEdit', });
lyr_VentracCut_7.set('fieldImages', {'id': 'TextEdit', 'Hole': 'TextEdit', 'Area Ft2': 'TextEdit', 'Area acres': 'TextEdit', 'All holes': 'TextEdit', 'Feature': 'TextEdit', });
lyr_Bunkers_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Hole': 'TextEdit', 'Number': 'TextEdit', 'Area ft2': 'TextEdit', 'Area acres': 'TextEdit', 'All holes': 'TextEdit', 'Feature': 'TextEdit', });
lyr_Fairways_9.set('fieldImages', {'id': 'TextEdit', 'Hole': 'TextEdit', 'Area Ft2': 'TextEdit', 'Area acres': 'TextEdit', 'All holes': 'TextEdit', 'Feature': 'TextEdit', });
lyr_Greens_10.set('fieldImages', {'id': 'TextEdit', 'Feature': 'TextEdit', 'Hole': 'TextEdit', 'Area Ft2': 'TextEdit', 'Area acres': 'TextEdit', 'All holes': 'TextEdit', });
lyr_Tees_11.set('fieldImages', {'fid': 'Hidden', 'id': 'Hidden', 'Hole': 'TextEdit', 'Color': 'TextEdit', 'Area ft2': 'TextEdit', 'Area acres': 'TextEdit', 'All holes': 'TextEdit', 'Feature': 'TextEdit', });
lyr_IrrigationLinesAssumed_12.set('fieldImages', {'id': 'TextEdit', 'Feature': 'TextEdit', 'Hole': 'TextEdit', 'Zone': 'TextEdit', 'Length': 'Range', 'Size': 'Range', });
lyr_IrrigationHeads_13.set('fieldImages', {'name': 'TextEdit', 'Feature': 'TextEdit', 'Hole': 'TextEdit', 'Area': 'TextEdit', 'Zone': 'TextEdit', 'Sys Name': 'TextEdit', 'Barcode': 'TextEdit', 'Yds Plate': 'Range', 'Model': 'TextEdit', 'located by': 'TextEdit', });
lyr_IrrigationMainLine_14.set('fieldImages', {'id': 'TextEdit', 'Line Name': 'TextEdit', 'Diameter': 'Range', 'Length': 'TextEdit', });
lyr_IrrigationValves_15.set('fieldImages', {'name': 'TextEdit', 'Hole': 'TextEdit', 'located by': 'TextEdit', 'Type': 'TextEdit', 'Area': 'TextEdit', 'Sys Name': 'TextEdit', 'Barcode': 'TextEdit', 'Yds Plate': 'Range', 'Model': 'TextEdit', 'Zone': 'Range', });
lyr_Waterpondslakes_1.set('fieldLabels', {});
lyr_Watercreeksgullieslinear_2.set('fieldLabels', {});
lyr_Buildings_3.set('fieldLabels', {'id': 'hidden field', 'Building': 'inline label - always visible', });
lyr_CartPathgravel_4.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', });
lyr_CartPathpaved_5.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', 'Length ft': 'no label', 'length mi': 'no label', });
lyr_RoughCut_6.set('fieldLabels', {'id': 'hidden field', 'Hole': 'inline label - visible with data', 'Area ft2': 'hidden field', 'Area acres': 'inline label - visible with data', 'All holes': 'hidden field', 'Feature': 'inline label - always visible', });
lyr_VentracCut_7.set('fieldLabels', {'id': 'no label', 'Hole': 'no label', 'Area Ft2': 'no label', 'Area acres': 'no label', 'All holes': 'no label', 'Feature': 'no label', });
lyr_Bunkers_8.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Hole': 'inline label - always visible', 'Number': 'hidden field', 'Area ft2': 'inline label - always visible', 'Area acres': 'hidden field', 'All holes': 'hidden field', 'Feature': 'inline label - always visible', });
lyr_Fairways_9.set('fieldLabels', {'id': 'hidden field', 'Hole': 'inline label - always visible', 'Area Ft2': 'hidden field', 'Area acres': 'inline label - always visible', 'All holes': 'hidden field', 'Feature': 'inline label - always visible', });
lyr_Greens_10.set('fieldLabels', {'id': 'hidden field', 'Feature': 'inline label - always visible', 'Hole': 'inline label - always visible', 'Area Ft2': 'inline label - always visible', 'Area acres': 'hidden field', 'All holes': 'hidden field', });
lyr_Tees_11.set('fieldLabels', {'Hole': 'inline label - always visible', 'Color': 'inline label - always visible', 'Area ft2': 'inline label - always visible', 'Area acres': 'hidden field', 'All holes': 'hidden field', 'Feature': 'inline label - always visible', });
lyr_IrrigationLinesAssumed_12.set('fieldLabels', {'id': 'hidden field', 'Feature': 'no label', 'Hole': 'inline label - always visible', 'Zone': 'inline label - always visible', 'Length': 'hidden field', 'Size': 'hidden field', });
lyr_IrrigationHeads_13.set('fieldLabels', {'name': 'hidden field', 'Feature': 'inline label - always visible', 'Hole': 'inline label - always visible', 'Area': 'inline label - always visible', 'Zone': 'inline label - always visible', 'Sys Name': 'inline label - always visible', 'Barcode': 'inline label - always visible', 'Yds Plate': 'inline label - always visible', 'Model': 'hidden field', 'located by': 'hidden field', });
lyr_IrrigationMainLine_14.set('fieldLabels', {'id': 'hidden field', 'Line Name': 'inline label - always visible', 'Diameter': 'hidden field', 'Length': 'header label - always visible', });
lyr_IrrigationValves_15.set('fieldLabels', {'name': 'no label', 'Hole': 'no label', 'located by': 'no label', 'Type': 'no label', 'Area': 'no label', 'Sys Name': 'no label', 'Barcode': 'no label', 'Yds Plate': 'no label', 'Model': 'no label', 'Zone': 'no label', });
lyr_IrrigationValves_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});