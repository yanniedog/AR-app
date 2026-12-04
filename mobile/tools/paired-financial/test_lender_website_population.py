import unittest

from paired_lender_website_population import expected_population


class WebsitePopulation(unittest.TestCase):
    def test_preserves_every_eligible_and_unrestricted_tier_identity(self):
        inputs = {"edition": {"tag":"example"},
                  "products":{"eligible":{"links":{"overview":"https://www.westpac.com.au/"}},"unknown":{}},
                  "public":{}, "sections":{"Mortgage":[["eligible",0],["unknown",0],["eligible",1]]}}
        expected = expected_population(inputs)["sections"]["Mortgage"]
        self.assertEqual((2,1),(expected["on"]["rates"],expected["on"]["products"]))
        self.assertEqual((3,2),(expected["off"]["rates"],expected["off"]["products"]))
        inputs["sections"]["Mortgage"][2] = ["eligible",2]
        changed = expected_population(inputs)["sections"]["Mortgage"]
        self.assertNotEqual(expected["on"]["sha256"],changed["on"]["sha256"])
        self.assertNotEqual(expected["off"]["sha256"],changed["off"]["sha256"])
