import { Component, inject } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { HousingLocation } from "../housinglocation";
import { HousingService } from "../housing.service";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-details",
  imports: [ReactiveFormsModule],
  templateUrl: "./details.component.html",
  styleUrl: "./details.component.scss",
})
export class DetailsComponent {
  route: ActivatedRoute = inject(ActivatedRoute);
  housingService: HousingService = inject(HousingService);
  hosuingLocationId = -1;
  housingLocation: HousingLocation | undefined;

  applyForm = new FormGroup({
    firstName: new FormControl(""),
    lastName: new FormControl(""),
    email: new FormControl(""),
  });

  constructor() {
    this.hosuingLocationId = Number(this.route.snapshot.params["id"]);
    this.housingService
      .getHousingLocationById(this.hosuingLocationId)
      .then((house: HousingLocation | undefined) => {
        this.housingLocation = house;
      });
  }

  submitApplication() {
    const { firstName, lastName, email } = this.applyForm.value;
    this.housingService.submitApplication(
      firstName ?? "",
      lastName ?? "",
      email ?? ""
    );
  }
}
