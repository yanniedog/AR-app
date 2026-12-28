import hashlib, json, pathlib, re, sys, xml.etree.ElementTree as ET, zipfile
archive, xml_path, oracle_path = map(pathlib.Path, sys.argv[1:4])
assert archive.stat().st_size == 23375
assert hashlib.sha256(archive.read_bytes()).hexdigest() == '0d6ec38aeef33e7280a558454b0603096fb6c0610f4dd0d52e83386276bfc337'
with zipfile.ZipFile(archive) as z:
    members=[i for i in z.infolist() if i.filename=='filters.xml']
    assert len(members)==1 and members[0].file_size==154547
    xml=z.read(members[0])
assert hashlib.sha256(xml).hexdigest()=='0ce2a95a7d9fecfddc290857bcb5cae8f6c84c1e6ac3283582af6e254282708b'
rows=[]
for n in ET.fromstring(xml).iter('node'):
    m=re.fullmatch(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', n.get('bounds',''))
    if m: rows.append(dict(id=re.sub(r'^.*:id/','',n.get('resource-id','')),bounds=list(map(int,m.groups())),pkg=n.get('package','')))
assert len(rows)==323
xml_path.write_bytes(xml)
oracle_path.write_text(json.dumps(rows),encoding='utf-8')
