"""Bind candidate website membership for every edition row to independent source decisions."""
import argparse
from pathlib import Path

from paired_financial_measure import SourceArchive, canonical, digest, edition_inputs, load, rate_sources, write
from paired_financial_website_sources import destinations, from_frozen


def population(sources, recording=False):
    archive = SourceArchive(sources, recording)
    if recording:
        import json
        index = json.loads(archive.fetch(rate_sources.DELIVERY + "app-payload-latest/dates-index.json"))
        core, edition = edition_inputs(archive, max(index["dates"]))
    else:
        edition = load(sources / "edition.json")
        core, measured = edition_inputs(archive, edition["tag"].removeprefix("app-payload-").split("-r",1)[0])
        if measured != edition:
            raise ValueError("Ranked population edition differs from authenticated sources")
    details, public, _ = from_frozen(archive, edition)
    sections = {section: [[row["product_key"], row["rate_index"]] for row in core["sections"][section]["rates"]]
                for section in ("Mortgage", "Savings", "TD")}
    products = {key: {"links": detail.get("links") or {}} for key, detail in details["products"].items()}
    return dict(edition=edition, products=products, public=public, sections=sections)


def expected_population(inputs):
    keys = {key for section in inputs["sections"].values() for key, _ in section}
    links = destinations({"products": inputs["products"]}, inputs["public"], keys)
    def describe(rows):
        return {"rates": len(rows), "products":len({key for key,_ in rows}), "sha256": digest(canonical(rows))}
    return {"edition":inputs["edition"], "sections": {
        section: {"on":describe([row for row in rows if row[0] in links]), "off": describe(rows)}
        for section,rows in inputs["sections"].items()}}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("sources",type=Path)
    parser.add_argument("output",type=Path)
    parser.add_argument("--live",action="store_true")
    args = parser.parse_args()
    write(args.output, population(args.sources,args.live))
